import { Barbershop } from "@prisma/client"
import Image from "next/image"
import { Card, CardContent } from "./ui/card"
import { Avatar, AvatarImage } from "./ui/avatar"
import PhoneItem from "./phone-item"

interface BarbershopSummaryProps {
  barbershop: Barbershop
}

const BarbershopSummary = ({ barbershop }: BarbershopSummaryProps) => {
  return (
    <>
      <div className="relative flex h-[180px] w-full items-end">
        <Image
          alt={`Mapa da barbearia ${barbershop.name}`}
          src="/map.png"
          fill
          className="object-cover"
        />

        <Card className="z-10 mx-5 mb-3 w-full py-3">
          <CardContent className="flex items-center gap-3">
            <Avatar className="h-11 w-11">
              <AvatarImage src={barbershop.imageUrl} />
            </Avatar>
            <div>
              <h3 className="font-bold">{barbershop.name}</h3>
              <p className="text-xs">{barbershop.address}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-none py-3">
        <CardContent className="px-2">
          <div className="space-y-2 border-b border-solid p-5">
            <h2 className="text-xs font-bold uppercase">Sobre nós</h2>
            <p className="text-justify text-sm hyphens-auto text-gray-400">
              {barbershop?.description}
            </p>
          </div>

          <div className="space-y-3 p-5">
            {barbershop.phones.map((phone) => (
              <PhoneItem phone={phone} key={phone} />
            ))}
          </div>

          <div className="space-y-2 border-t border-solid p-5 text-sm">
            <div className="flex justify-between">
              <p className="text-gray-400">Segunda</p>
              <p>Fechado</p>
            </div>

            <div className="flex justify-between">
              <p className="text-gray-400">Terça-Feira</p>
              <p>9:00 - 21:00</p>
            </div>

            <div className="flex justify-between">
              <p className="text-gray-400">Quarta-Feira</p>
              <p>9:00 - 21:00</p>
            </div>

            <div className="flex justify-between">
              <p className="text-gray-400"> Quinta-Feira</p>
              <p>9:00 - 21:00</p>
            </div>

            <div className="flex justify-between">
              <p className="text-gray-400">Sexta-Feira</p>
              <p>9:00 - 21:00</p>
            </div>

            <div className="flex justify-between">
              <p className="text-gray-400">Sábado</p>
              <p>9:00 - 17:00</p>
            </div>

            <div className="flex justify-between">
              <p className="text-gray-400">Domingo</p>
              <p>Fechado</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  )
}

export default BarbershopSummary
