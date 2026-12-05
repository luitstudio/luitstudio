import { Plus, Search } from "lucide-react";
import Link from "next/link";

import { DeletePostButton } from "@/components/admin/DeletePostButton";
import { Badge } from "@/components/admin/studio-original/ui/badge";
import { Button } from "@/components/admin/studio-original/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/studio-original/ui/card";
import { Input } from "@/components/admin/studio-original/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/studio-original/ui/table";
import { getAllPostsForAdmin } from "@/lib/blog";
import { formatDate } from "@/utils/format-date";

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; page?: string }> }) {
  const { q = "", status = "all", page = "1" } = await searchParams;
  const posts = await getAllPostsForAdmin();
  const query = q.trim().toLowerCase();
  const filtered = posts.filter((post) => (!query || `${post.title} ${post.slug}`.toLowerCase().includes(query)) && (status === "published" ? post.published : status === "draft" ? !post.published : true));
  const pages = Math.max(1, Math.ceil(filtered.length / 10));
  const currentPage = Math.min(pages, Math.max(1, Number.parseInt(page, 10) || 1));
  const visible = filtered.slice((currentPage - 1) * 10, currentPage * 10);
  const pageHref = (number: number) => `/admin/blog?${new URLSearchParams({ q, status, page: String(number) })}`;

  return <div className="flex flex-col gap-4 md:gap-6">
    <div className="flex flex-wrap items-start justify-between gap-4"><div><h1 className="text-2xl font-semibold tracking-tight">Blog posts</h1><p className="text-muted-foreground mt-1 text-sm">{posts.length} posts · {posts.filter((post) => post.published).length} published</p></div><Button asChild><Link href="/admin/blog/new"><Plus />New post</Link></Button></div>
    <Card><CardHeader><CardTitle>All posts</CardTitle><CardDescription>Search, review and manage published and draft content.</CardDescription></CardHeader><CardContent className="flex flex-col gap-4"><form className="flex flex-col gap-2 sm:flex-row"><label className="sr-only" htmlFor="post-search">Search posts</label><div className="relative min-w-0 flex-1"><Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" /><Input id="post-search" name="q" type="search" defaultValue={q} placeholder="Search posts..." className="pl-8" /></div><label className="sr-only" htmlFor="post-status">Post status</label><select id="post-status" name="status" defaultValue={status} className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"><option value="all">All statuses</option><option value="published">Published</option><option value="draft">Draft</option></select><Button type="submit" variant="outline">Filter</Button></form>
      {filtered.length === 0 ? <p className="text-muted-foreground py-16 text-center text-sm">{posts.length ? "No posts match your filters." : "No posts yet. Create your first one."}</p> : <><Table><TableHeader><TableRow><TableHead>Title</TableHead><TableHead>Status</TableHead><TableHead>Updated</TableHead><TableHead><span className="sr-only">Actions</span></TableHead></TableRow></TableHeader><TableBody>{visible.map((post) => <TableRow key={post.id}><TableCell className="max-w-80"><Link href={`/admin/blog/${post.id}`} className="block truncate font-medium hover:underline">{post.title}</Link><p className="text-muted-foreground truncate text-sm">/blog/{post.slug}</p></TableCell><TableCell><Badge variant={post.published ? "default" : "secondary"}>{post.published ? "Published" : "Draft"}</Badge></TableCell><TableCell>{formatDate(post.updatedAt)}</TableCell><TableCell><DeletePostButton id={post.id} title={post.title} /></TableCell></TableRow>)}</TableBody></Table><div className="text-muted-foreground flex items-center justify-between gap-3 text-sm"><span>Page {currentPage} of {pages} · {filtered.length} posts</span><div className="flex gap-2">{currentPage > 1 && <Button asChild size="sm" variant="outline"><Link href={pageHref(currentPage - 1)}>Previous</Link></Button>}{currentPage < pages && <Button asChild size="sm" variant="outline"><Link href={pageHref(currentPage + 1)}>Next</Link></Button>}</div></div></>}</CardContent></Card>
  </div>;
}
