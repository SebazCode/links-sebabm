import type { ReactNode } from "react";
import styles from "@/components/css/cardLink.module.css";

interface CardLinksProps {
    index: number;
    tag: string;
    title: string;
    handle: string;
    url: string;
    icon: ReactNode;
}

export default function CardLinks({ index, tag, title, handle, url, icon }: CardLinksProps) {
    return (
        <a href={url} target="_blank" rel="noopener noreferrer" className={styles.card}>
            <div className={styles.cardTop}>
                <span className={styles.index}>{String(index).padStart(2, "0")}</span>
                <span className={styles.tag}>{tag}</span>
            </div>
            <div className={styles.body}>
                <span className={styles.icon} aria-hidden="true">{icon}</span>
                <div className={styles.text}>
                    <h2 className={styles.title}>{title}</h2>
                    <p className={styles.handle}>{handle}</p>
                </div>
                <span className={styles.arrow} aria-hidden="true">&rarr;</span>
            </div>
        </a>
    );
}
