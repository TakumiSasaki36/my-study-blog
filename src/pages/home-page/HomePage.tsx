import { CategoryCard } from "../../shared/components/common/category-card";
import { SectionCard } from "../../shared/components/common/section-card"
import { MainLayout } from "../../shared/components/layout/main-layout/MainLayout"
import { homeNavItems, homeCategoryCards, homeSections, homeHeaderContents } from "./consts";
import "./HomePage.css";


export function HomePage() {
    return (
        <MainLayout
            headerProps={homeHeaderContents}
            navigationProps={{
                items: homeNavItems
            }}
        >
            <section className="home-page">
                <div>
                    <SectionCard
                        title={homeSections.about.title}
                        description={homeSections.about.description}
                    >
                        <div></div>
                    </SectionCard>

                    <SectionCard
                        title={homeSections.category.title}
                        description={homeSections.category.description}
                    >
                        <div className="category-card-grid">
                            {homeCategoryCards.map((card) => (
                                <CategoryCard
                                    key={card.title}
                                    title={card.title}
                                    description={card.description}
                                    imageSrc={card.imageSrc}
                                    buttonLabel={card.buttonLabel}
                                    buttonHref={card.buttonHref}
                                />
                            ))}
                        </div>
                    </SectionCard>
                </div>
            </section>
        </MainLayout>
    )
}