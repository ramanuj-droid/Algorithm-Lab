import Link from "next/link";
import {  ChevronRight,Home,  Layers3, } from "lucide-react";

import "./DSHeader.css";

interface DSHeaderProps {  title: string;  description: string;}

export default function DSHeader({
  title,
  description,
}: DSHeaderProps) {
  return (
    <section className="ds-header">

      {/* Breadcrumb */}
      <div className="ds-breadcrumb">
        <Link href="/">
          <Home size={15} />
          Home
        </Link>

        <ChevronRight size={15} />
        <Link href="/data-structures"> Data Structures </Link>
        <ChevronRight size={15} />

        <span>{title}</span>
      </div>

      {/* Header Content */}
      <div className="ds-header-content">
        <div className="ds-header-icon">
          <Layers3 size={29} />
        </div>

        <div className="ds-header-text">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>

    </section>
  );
}