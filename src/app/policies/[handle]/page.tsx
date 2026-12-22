import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PolicyPageView } from "@/components/PolicyPage";
import { getNavigation, getSite } from "@/lib/catalog";
import { getPolicy } from "@/lib/policies";

type PolicyRouteProps = {
  params: Promise<{ handle: string }>;
};

export async function generateMetadata({ params }: PolicyRouteProps): Promise<Metadata> {
  const { handle } = await params;
  const policy = getPolicy(handle);
  if (!policy) {
    return { title: "Policy not found | Jina Fashion Hub" };
  }
  const site = getSite();
  return {
    title: `${policy.title} | ${site.name}`,
    description: `${policy.title} for ${site.name}.`,
  };
}

export default async function PolicyRoute({ params }: PolicyRouteProps) {
  const { handle } = await params;
  const policy = getPolicy(handle);
  if (!policy) {
    notFound();
  }

  const site = getSite();
  const navigation = getNavigation();

  return (
    <>
      <AnnouncementBar />
      <Header siteName={site.name} logoSrc={site.logo} menu={navigation.mainMenu} />
      <main
        className="content-page"
        style={{ padding: "48px 0 72px", background: "#ffffff" }}
      >
        <div className="page-width policy-page__wrap">
          <PolicyPageView policy={policy} />
        </div>
      </main>
      <Footer />
    </>
  );
}
