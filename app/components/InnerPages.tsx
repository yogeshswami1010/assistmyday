import type { ReactNode } from "react";
import styles from "./InnerPages.module.css";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import { PageStructuredData } from "./StructuredData";

export default function InnerPages({ children, active, page }: {
  children: ReactNode; active: string;
  page?: { path: string; name: string; parent?: { path: string; name: string } };
}) {
  return (
    <div className={styles.shell}>
      {page && <PageStructuredData {...page} />}
      <SiteHeader active={active} />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
