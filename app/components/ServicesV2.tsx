import Link from "next/link";
import styles from "../services/services-v2.module.css";

export type ServiceMetric = { label: string; value: string };
export type ServiceCapability = { title: string; desc: string };
export type ServiceStep = { title: string; desc: string };
export type ServiceTaskGroup = { title: string; items: string[] };
export type ServiceModuleData = {
  title: string;
  desc: string;
  href: string;
  badge?: string;
  cta?: string;
  tasks?: string[];
  requested?: string[];
};

export function ServiceStatusPanel({
  label,
  title,
  metrics,
}: {
  label: string;
  title: string;
  metrics: ServiceMetric[];
}) {
  return (
    <aside className={styles.statusPanel} aria-label={label}>
      <p className={styles.statusLabel}>{label}</p>
      <h2 className={styles.statusTitle}>{title}</h2>
      <dl className={styles.statusStats}>
        {metrics.map((metric) => (
          <div className={styles.stat} key={metric.label}>
            <dt className={styles.statLabel}>{metric.label}</dt>
            <dd className={styles.statValue}>{metric.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export function ServiceCapabilityStrip({ items }: { items: ServiceCapability[] }) {
  return (
    <div className={styles.capabilities}>
      {items.map((item) => (
        <article className={styles.capability} key={item.title}>
          <span className={styles.capabilityMarker} aria-hidden="true" />
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </article>
      ))}
    </div>
  );
}

export function ServiceTaskGrid({ groups }: { groups: ServiceTaskGroup[] }) {
  return (
    <div className={styles.taskGrid}>
      {groups.map((group) => (
        <article className={styles.taskGroup} key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function ServiceModule({
  item,
  index,
  taskLabel = "Typical Tasks",
  requestedLabel = "Most Requested",
  defaultCta = "Learn More",
}: {
  item: ServiceModuleData;
  index: number;
  taskLabel?: string;
  requestedLabel?: string;
  defaultCta?: string;
}) {
  return (
    <article className={styles.module}>
      <div className={styles.moduleTop}>
        <span className={styles.moduleIndex}>{String(index + 1).padStart(2, "0")}</span>
        {item.badge ? <span className={styles.moduleBadge}>{item.badge}</span> : null}
      </div>
      <h3 className={styles.moduleTitle}>{item.title}</h3>
      <p className={styles.moduleDescription}>{item.desc}</p>
      {item.tasks?.length ? (
        <div className={styles.moduleDetails}>
          <h4>{taskLabel}</h4>
          <ul>{item.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
        </div>
      ) : null}
      {item.requested?.length ? (
        <div className={`${styles.moduleDetails} ${styles.requested}`}>
          <h4>{requestedLabel}</h4>
          <ul>{item.requested.map((request) => <li key={request}>{request}</li>)}</ul>
        </div>
      ) : null}
      <Link className={styles.moduleLink} href={item.href}>
        {item.cta ?? defaultCta} <span className="ml-2" aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export function ServiceProcess({ steps }: { steps: ServiceStep[] }) {
  return (
    <ol className={styles.processList}>
      {steps.map((step, index) => (
        <li className={styles.processStep} key={step.title}>
          <span className={styles.processNumber}>{String(index + 1).padStart(2, "0")}</span>
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </li>
      ))}
    </ol>
  );
}

export function ServiceFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className={styles.faqList}>
      {items.map((item) => (
        <details className={styles.faqItem} key={item.q}>
          <summary>{item.q}<span className={styles.faqGlyph} aria-hidden="true">+</span></summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
