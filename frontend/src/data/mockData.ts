export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    imageAlt: string;
}

export const highlights: MenuItem[] = [
    {
        id: "1",
        name: "Margherita Especial",
        description: "Molho de tomate artesanal, muçarela de búfala, manjericão fresco e azeite extra virgem.",
        price: 54,
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvTgV_KQr1ZGDynw0KrCs3KWi0QkxKFTNpE0iYmh1jA4YAGdGw8x6R9p_l_D9RSKeC6JPMQXO4gXyDv0ww4rS03RB3sSndNZH9P7B8pvC0-od2kU6yFGSvUnDwfV8o4gv8T1gaorgmYMrUbOLWVsOu3fzlFORs2eMBhgcGUifK6wsLbXJTJeQgC62PGQJAN1dCgkKBd6OsiFyeRb63TVaC8De-X-pOOdANrUc6FiZG6JtXUOMlNg_8-4OACZppZrPUiFHtKnK1Oc0",
        imageAlt: "Classic Italian Margherita pizza close up"
    },
    {
        id: "2",
        name: "Pepperoni Supremo",
        description: "Camadas generosas de pepperoni selecionado sobre muçarela premium e orégano chileno.",
        price: 62,
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1cv3-lHcpi3V_xOlpWj31ETfrMvgvRgOXSJ_lo9HXidKS8AH6IS8lLCqb5QHLhpS_9lZ73VwousWnZg6OeVfSDLervfNG58cLVq9Ndv86FL-731j4q2xpNa5ftnhnRyiPPwR51e6422NXd1Z-iz_w-F11B0Z3MICoFp3Xy2KdnZgBP58gA-jJIOKKJ7gX6var_SjEe_SUfgdKoRJRfs6FEOSo_dK0LTOB9ayHz_r6XQ7MHntgsJOkBuR-BSSWMoylHDbQEbBPE64",
        imageAlt: "Spicy pepperoni pizza with melted cheese"
    },
    {
        id: "3",
        name: "Portuguesa de Casa",
        description: "Presunto cozido, ovos, cebola, ervilha e azeitonas pretas sobre muçarela derretida.",
        price: 58,
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBHolXFs1mJC_KfdF6gt24Y_gc8hDGdNtfmJRjRsaa7OMuIe2Pr0y1TNwiaf0n6m61bYQdJl9ruWIa8tF0MOqLg-FwC5VsRWrgaugpqXoAonAKBpN6rnTETB9Pgw4IqNslvouviQkj9pRph0QJEfZ4xtHAuxk_JcowAcnBmjaBmK74PItdsJoAHwn77aUrTh4t5_9kuHXlHngE8KMH7XEy5PdB-1Vw1MGvl8zgfirZIuzXv32N5hlnQurTueezGnlFKWlcALnwgXnA",
        imageAlt: "Traditional Brazilian style Portuguese pizza"
    }
];
