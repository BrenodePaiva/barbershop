import { Button } from "./_components/ui/button"
import Image from "next/image"
import BarbershopItem from "./_components/barbershop-item"
import { quickSearchOptions } from "./_constants/search"
import BookingItem from "./_components/booking-item"
import Search from "./_components/search"
import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "./_lib/auth"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { getConfirmedBookings } from "./_data/get-confirmed-bookings"
import { getBarbershops } from "./_data/get-barbershops"
import { getPopularBarbershops } from "./_data/get-popular-barbershops"

const Home = async () => {
  const session = await getServerSession(authOptions)
  const barbershops = await getBarbershops()
  const popularBarbershops = await getPopularBarbershops()
  const bookings = await getConfirmedBookings()
  return (
    <div>
      <div className="">
        <div className="p-5 md:relative md:mb-5 md:grid md:h-full md:w-full md:grid-cols-2 md:gap-16">
          <Image
            alt="banner barbearia"
            src="/bghome.jpg"
            fill
            className="hidden md:block md:object-cover"
          />
          <div className="inset-0 z-10 hidden bg-black/85 md:absolute md:block" />

          <div className="z-20 md:max-w-[490px]">
            <h2 className="text-xl font-bold">
              Olá, {session?.user ? session.user.name : "bem vindo"}
            </h2>
            <p>
              <span className="capitalize">
                {format(new Date(), "EEEE, dd ", { locale: ptBR })}
              </span>
              de
              <span className="capitalize">
                {format(new Date(), " MMMM", { locale: ptBR })}
              </span>
            </p>

            <div className="mt-6">
              <Search />
            </div>

            <div className="scrollbar-vintage mt-6 flex gap-3 overflow-x-auto pb-1">
              {quickSearchOptions.map((option) => (
                <Button variant="secondary" key={option.title} asChild>
                  <Link href={`/barbershop?service=${option.title}`}>
                    <Image
                      alt={option.title}
                      src={option.imageUrl}
                      width={16}
                      height={16}
                    />
                    {option.title}
                  </Link>
                </Button>
              ))}
            </div>

            <div className="relative mt-6 h-[150px] w-full md:hidden">
              <Image
                alt="Banner Agende nos melhores com FSW Barber"
                src="/Banner-01.png"
                fill
                className="rounded-xl object-cover"
              />
            </div>

            {bookings.length > 0 && (
              <>
                <h2 className="mt-6 mb-3 text-xs font-bold text-gray-400 uppercase">
                  Agendamentos
                </h2>
                <div className="scrollbar-vintage flex gap-3 overflow-x-auto pb-1">
                  {bookings.map((booking) => (
                    <BookingItem
                      booking={JSON.parse(JSON.stringify(booking))}
                      key={booking.id}
                      width="min-w-[90%] md:min-w-full"
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="z-20">
            <h2 className="mt-6 mb-3 text-xs font-bold text-gray-400 uppercase">
              Recomendados
            </h2>
            <div className="scrollbar-vintage flex gap-4 overflow-auto pb-1">
              {barbershops.map((barbershop) => (
                <BarbershopItem key={barbershop.id} barbershop={barbershop} />
              ))}
            </div>
          </div>
        </div>

        <div className="p-5">
          <h2 className="mt-6 mb-3 text-xs font-bold text-gray-400 uppercase">
            Populares
          </h2>
          <div className="scrollbar-vintage flex gap-4 overflow-x-auto pb-1">
            {popularBarbershops.map((barbershop) => (
              <BarbershopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
