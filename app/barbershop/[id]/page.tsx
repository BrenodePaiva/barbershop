import BarbershopSummary from "@/app/_components/barbershop-summary"
import Header from "@/app/_components/header"
import PhoneItem from "@/app/_components/phone-item"
import ServiceItem from "@/app/_components/service-item"
import SidebarSheet from "@/app/_components/sidebar-sheet"
import { Button } from "@/app/_components/ui/button"
import { Sheet, SheetTrigger } from "@/app/_components/ui/sheet"
import { getIdBarbershop } from "@/app/_data/get-id-barbershop"
import { ChevronLeftIcon, MapPinIcon, MenuIcon, StarIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

interface BarbershopPageProps {
  params: Promise<{ id: string }>
}

const BarbershopPage = async ({ params }: BarbershopPageProps) => {
  const barbershop = await getIdBarbershop((await params).id)

  if (!barbershop) {
    return notFound()
  }
  return (
    <>
      <div className="hidden lg:block">
        <Header />
      </div>
      <div className="lg:flex lg:justify-center lg:gap-6 lg:p-5">
        <div className="lg:max-w-[700px] lg:flex-2">
          <div className="relative h-[250px] w-full lg:h-[487px]">
            <Image
              alt={barbershop?.name}
              src={barbershop?.imageUrl}
              fill
              className="object-cover"
            />

            <div className="lg:hidden">
              <Button
                size="icon"
                variant="secondary"
                className="absolute top-4 left-4"
                asChild
              >
                <Link href="/">
                  <ChevronLeftIcon />
                </Link>
              </Button>

              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-4 right-4"
                  >
                    <MenuIcon />
                  </Button>
                </SheetTrigger>
                <SidebarSheet />
              </Sheet>
            </div>
          </div>

          <div className="border-b border-solid p-5 lg:px-0">
            <h1 className="mb-3 text-xl font-bold">{barbershop?.name}</h1>
            <div className="lg:flex lg:justify-between">
              <div className="mb-2 flex items-center gap-2">
                <MapPinIcon className="text-primary" />
                <p className="text-sm">{barbershop?.address}</p>
              </div>

              <div className="flex items-center gap-2">
                <StarIcon className="text-primary fill-primary" />
                <p className="text-sm">5,0 (499 avaliações)</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 border-b border-solid p-5 lg:hidden">
            <h2 className="text-xs font-bold text-gray-400 uppercase">
              Sobre nós
            </h2>
            <p className="text-justify text-sm">{barbershop?.description}</p>
          </div>

          <div className="space-y-3 border-b border-solid p-5 lg:border-none">
            <h2 className="text-xs font-bold text-gray-400 uppercase">
              Serviços
            </h2>
            <div className="space-y-3 lg:grid lg:min-h-auto lg:grid-cols-2 lg:space-y-0 lg:gap-x-5 lg:gap-y-3">
              {barbershop.services.map((service) => (
                <ServiceItem
                  key={service.id}
                  service={JSON.parse(JSON.stringify(service))}
                  barbershop={JSON.parse(JSON.stringify(barbershop))}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3 p-5 lg:hidden">
            {barbershop.phones.map((phone) => (
              <PhoneItem phone={phone} key={phone} />
            ))}
          </div>
        </div>

        <div className="hidden lg:block lg:max-w-[350px] lg:flex-1">
          <BarbershopSummary barbershop={barbershop} />
        </div>
      </div>
    </>
  )
}

export default BarbershopPage
