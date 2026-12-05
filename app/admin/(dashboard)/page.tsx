import Link from "next/link";
import { BriefcaseBusiness, FileText, GraduationCap, Mail } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/studio-original/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/studio-original/ui/table";
import { StudioActivity } from "@/components/admin/studio-original/StudioActivity";
import { getAllApplicationsForAdmin, getAllOpeningsForAdmin } from "@/lib/careers";
import { getAllPostsForAdmin } from "@/lib/blog";
import { getAllContactSubmissionsForAdmin } from "@/lib/contact-submissions";
import { getEnrolledStudents } from "@/lib/students";
import { getCertificates } from "@/lib/certificates";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/utils/format-date";

export default async function AdminOverviewPage() {
  const supabase = await createClient();
  const checks = await Promise.all([
    supabase.from("blog_posts").select("id", { count: "exact", head: true }), supabase.from("job_openings").select("id", { count: "exact", head: true }), supabase.from("job_applications").select("id", { count: "exact", head: true }), supabase.from("contact_submissions").select("id", { count: "exact", head: true }), supabase.from("intern_applications").select("id", { count: "exact", head: true }).eq("status", "accepted"), supabase.from("certificates").select("id", { count: "exact", head: true }), supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("published", true), supabase.from("job_openings").select("id", { count: "exact", head: true }).eq("status", "published")
  ]);
  const unavailable = checks.some((check) => check.error);
  const [posts, openings, applications, messages, students, certificates] = await Promise.all([getAllPostsForAdmin(), getAllOpeningsForAdmin(), getAllApplicationsForAdmin(), getAllContactSubmissionsForAdmin(), getEnrolledStudents(), getCertificates()]);
  const published = checks[6].count ?? 0;
  const incomplete = unavailable || [posts.length, openings.length, applications.length, messages.length, students.length, certificates.length].some((length, index) => checks[index].count !== length);
  const metrics = [
    { label: "Contact enquiries", value: checks[3].count, icon: Mail, href: "/admin/contact-submissions", note: "Contact submissions" }, { label: "Career applications", value: checks[2].count, icon: BriefcaseBusiness, href: "/admin/careers/applications", note: `${checks[7].count ?? 0} open roles` }, { label: "Published blog posts", value: checks[6].count, icon: FileText, href: "/admin/blog", note: `${(checks[0].count ?? 0) - published} drafts` }, { label: "Students", value: checks[4].count, icon: GraduationCap, href: "/admin/students", note: `${checks[5].count ?? 0} certificates` }
  ];
  const daily = new Map<string, { date: string; enquiries: number; applications: number; students: number }>();
  function add(timestamp: string, kind: "enquiries" | "applications" | "students") { if (!timestamp || !Number.isFinite(Date.parse(timestamp))) return; const date = timestamp.slice(0, 10); const point = daily.get(date) ?? { date, enquiries: 0, applications: 0, students: 0 }; point[kind] += 1; daily.set(date, point); }
  messages.forEach((item) => add(item.createdAt, "enquiries")); applications.forEach((item) => add(item.createdAt, "applications")); students.forEach((item) => add(item.appliedAt, "students"));
  const points = [...daily.values()].sort((a, b) => a.date.localeCompare(b.date));
  return <div className="admin-dashboard @container/main flex min-w-0 flex-col gap-4 md:gap-6">
    {unavailable && <p role="alert" className="rounded-lg border p-4 text-sm">Some dashboard data could not be loaded. Check database permissions and connectivity.</p>}
    <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">{metrics.map((metric) => <Card key={metric.label} className="dashboard-metric-card rounded-2xl border border-[#262626] bg-gradient-to-b from-[#171717] to-[#212121] text-[#fafafa] shadow-none ring-0"><CardHeader><CardTitle><div className="dashboard-icon flex h-9 w-9 items-center justify-center rounded-xl border border-[#353535] bg-[#242424] text-[#a1a1aa]"><metric.icon className="size-4" /></div></CardTitle><CardDescription className="dashboard-muted text-sm text-[#a1a1aa]">{metric.label}</CardDescription></CardHeader><CardContent className="flex flex-col gap-1"><div className="text-3xl font-semibold leading-none tracking-tight text-[#fafafa] tabular-nums">{unavailable ? "—" : metric.value}</div><p className="dashboard-muted text-sm text-[#a1a1aa]">{unavailable ? "Unavailable" : metric.note}</p><Link href={metric.href} className="sr-only">View {metric.label}</Link></CardContent></Card>)}</div>
    {!unavailable && incomplete && <p role="status" className="rounded-lg border p-4 text-sm">Activity records are incomplete or exceeded the retrieval limit; the chart is unavailable.</p>}
    {!incomplete && <StudioActivity points={points} />}
    {!unavailable && <Card className="dashboard-card min-w-0 rounded-2xl border border-[#262626] bg-[#181818] text-[#fafafa] shadow-none ring-0"><CardHeader><CardTitle className="leading-none">Recent enquiries</CardTitle><CardDescription className="text-[#a1a1aa]">Latest contact form submissions.</CardDescription></CardHeader><CardContent className="min-w-0 pt-0"><Table><TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Interest</TableHead><TableHead>Received</TableHead></TableRow></TableHeader><TableBody>{messages.slice(0, 10).map((item) => <TableRow key={item.id}><TableCell><Link href={`/admin/contact-submissions/${item.id}`} className="underline-offset-4 hover:underline">{item.name}</Link></TableCell><TableCell>{item.interest}</TableCell><TableCell>{formatDate(item.createdAt)}</TableCell></TableRow>)}</TableBody></Table>{messages.length === 0 && <p className="text-[#a1a1aa] py-8 text-center text-sm">No enquiries available.</p>}</CardContent></Card>}
  </div>;
}
