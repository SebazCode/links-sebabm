import Image from "next/image";
import styles from "@/components/css/containerCards.module.css";
import CardLinks from "@/components/CardLinks";

const GlobeIcon = () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
);

const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
);

const links = [
    {
        tag: "Portafolio",
        title: "sebabm.cl",
        handle: "Proyectos, estudios y áreas",
        url: "https://sebabm.cl",
        icon: <GlobeIcon />,
    },
    {
        tag: "Instagram",
        title: "Instagram personal",
        handle: "@sebazhk",
        url: "https://instagram.com/sebazhk",
        icon: <InstagramIcon />,
    },
];

export default function ContainerCards() {
    return (
        <section className={styles.container}>
            <header className={styles.header}>
                <div className={styles.portraitWrap}>
                    <div className={styles.portraitGlow} aria-hidden="true" />
                    <div className={styles.portrait}>
                        <Image
                            src="/img/avatar.png"
                            alt="Sebastián Benavides"
                            className={styles.profileImage}
                            width={160}
                            height={160}
                            priority
                        />
                    </div>
                </div>

                <div className={styles.status}>
                    <span className={styles.statusDot} aria-hidden="true" />
                    Estudiante · Creador · Emprendedor
                </div>

                <h1 className={styles.title}>
                    Sebastián <span>Benavides</span>
                </h1>
                <p className={styles.description}>
                    Estudiante de Ingeniería Civil en Computación en la Universidad de Chile.
                </p>
            </header>

            <div className={styles.linksList}>
                {links.map((item, i) => (
                    <CardLinks key={item.url} index={i + 1} {...item} />
                ))}
            </div>
        </section>
    );
}
