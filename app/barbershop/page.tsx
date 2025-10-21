import BarbershopItem from "../_components/barbershop-item"
import Search from "../_components/search"
import { getSearchBarbershop } from "../_data/get-search-barbershop"

interface BarbershopsPageProps {
  searchParams: Promise<{
    title?: string
    service?: string
  }>
}

const BarbershopsPage = async ({ searchParams }: BarbershopsPageProps) => {
  const { title, service } = await searchParams
  const barbershops = await getSearchBarbershop({ title, service })
  return (
    <div>
      <div className="my-6 max-w-[500px] px-5 md:hidden">
        <Search />
      </div>

      <div className="px-5">
        <h2 className="mt-6 mb-3 text-xs font-bold text-gray-400 uppercase">
          Resultados para &quot;{title || service}
          &quot;
        </h2>

        <div className="mb-5 flex flex-wrap gap-4">
          {barbershops.map((barbershop) => (
            <BarbershopItem key={barbershop.id} barbershop={barbershop} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default BarbershopsPage
