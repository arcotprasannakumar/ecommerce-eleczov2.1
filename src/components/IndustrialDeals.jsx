import { Link } from "react-router-dom";
import { industrialDealsContent } from "../data/storeData";

export default function IndustrialDeals() {
  const getBannerLink = (item) => `/industrial-deals/${item.slug}`;

  return (
    <section className="w-full bg-white py-3">
      <div className="mx-auto w-full max-w-[1800px] px-[3px] sm:px-[4px] lg:px-[3px]">
        <Link
          to={getBannerLink(industrialDealsContent.banner)}
          className="block overflow-hidden rounded-[2px]"
        >
          <img
            src={industrialDealsContent.banner.image}
            alt={industrialDealsContent.banner.alt}
            className="block h-[120px] w-full object-cover sm:h-[150px] md:h-[180px] lg:h-[260px]"
          />
        </Link>

        <div className="mt-[10px] grid grid-cols-1 gap-[10px] lg:grid-cols-[1.48fr_1fr]">
          <Link
            to={getBannerLink(industrialDealsContent.highlight)}
            className="block overflow-hidden rounded-[10px]"
          >
            <img
              src={industrialDealsContent.highlight.image}
              alt={industrialDealsContent.highlight.alt}
              className="block h-[90px] w-full object-cover sm:h-[110px] md:h-[130px] lg:h-[380px]"
            />
          </Link>

          <div className="grid content-start grid-cols-2 gap-[10px] self-start">
            {industrialDealsContent.tiles.map((tile) => (
              <Link
                key={tile.id}
                to={getBannerLink(tile)}
                className="block overflow-hidden rounded-[10px]"
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  className="block h-[100px] w-full rounded-[10px] object-cover sm:h-[120px] md:h-[140px] lg:h-[185px]"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
