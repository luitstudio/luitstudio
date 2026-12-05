import { ArrowUpRight, Inbox, Plus, Search } from "lucide-react";
import Link from "next/link";

import { deleteOpening } from "@/app/admin/(dashboard)/careers/actions";
import { DeleteEntityButton } from "@/components/admin/DeleteEntityButton";
import { Badge } from "@/components/admin/studio-original/ui/badge";
import { Button } from "@/components/admin/studio-original/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/studio-original/ui/card";
import { Input } from "@/components/admin/studio-original/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/studio-original/ui/table";
import { getAllApplicationsForAdmin, getAllOpeningsForAdmin } from "@/lib/careers";
import { formatDate } from "@/utils/format-date";

export default async function AdminCareersPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const { q = "", status = "all" } = await searchParams;
  const [openings, applications] = await Promise.all([getAllOpeningsForAdmin(), getAllApplicationsForAdmin()]);
  const query = q.trim().toLowerCase();
  const filtered = openings.filter((opening) => (!query || `${opening.title} ${opening.department ?? ""} ${opening.location}`.toLowerCase().includes(query)) && (status === "all" || opening.status === status));
  const newApplicationCount = applications.filter((application) => application.status === "new").length;
  const badgeVariant = (value: string) => value === "published" ? "default" : value === "closed" ? "destructive" : "secondary";
  return <div className="flex flex-col gap-4 md:gap-6">
    <div className="flex flex-wrap items-start justify-between gap-4"><div><h1 className="text-2xl font-semibold tracking-tight">Job openings</h1><p className="text-muted-foreground mt-1 text-sm">{openings.length} openings · {openings.filter((opening) => opening.status === "published").length} published</p></div><div className="flex flex-wrap gap-2"><Button asChild variant="outline"><Link href="/admin/careers/applications"><Inbox />Applications{newApplicationCount ? ` (${newApplicationCount} new)` : ""}</Link></Button><Button asChild><Link href="/admin/careers/new"><Plus />New opening</Link></Button></div></div>
    <Card><CardHeader><CardTitle>Open roles</CardTitle><CardDescription>Manage roles and review their publishing status.</CardDescription></CardHeader><CardContent className="flex flex-col gap-4"><form className="flex flex-col gap-2 sm:flex-row"><label htmlFor="opening-search" className="sr-only">Search roles</label><div className="relative min-w-0 flex-1"><Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" /><Input id="opening-search" name="q" type="search" defaultValue={q} placeholder="Search roles..." className="pl-8" /></div><label htmlFor="opening-status" className="sr-only">Status</label><select id="opening-status" name="status" defaultValue={status} className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"><option value="all">All statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="closed">Closed</option></select><Button type="submit" variant="outline">Filter</Button></form>{filtered.length === 0 ? <p className="text-muted-foreground py-16 text-center text-sm">{openings.length ? "No roles match your filters." : "No openings yet."}</p> : <Table><TableHeader><TableRow><TableHead>Role</TableHead><TableHead>Updated</TableHead><TableHead>Status</TableHead><TableHead><span className="sr-only">Actions</span></TableHead></TableRow></TableHeader><TableBody>{filtered.map((opening) => <TableRow key={opening.id}><TableCell className="max-w-96"><Link href={`/admin/careers/${opening.id}`} className="block truncate font-medium hover:underline">{opening.title}</Link><p className="text-muted-foreground truncate text-sm">{[opening.department, opening.employmentType, opening.location].filter(Boolean).join(" · ")}</p></TableCell><TableCell>{formatDate(opening.updatedAt)}</TableCell><TableCell><Badge variant={badgeVariant(opening.status)} className="capitalize">{opening.status}</Badge></TableCell><TableCell><div className="flex items-center gap-2">{opening.status === "published" && <Button asChild size="icon-sm" variant="ghost"><a href={`/career/apply/${opening.slug}`} target="_blank" rel="noreferrer" aria-label={`View ${opening.title} live`}><ArrowUpRight /></a></Button>}<DeleteEntityButton id={opening.id} label={opening.title} action={deleteOpening} /></div></TableCell></TableRow>)}</TableBody></Table>}</CardContent></Card>
  </div>;
}
