import "server-only"
import { db } from "../_lib/prisma"

export const getIdBarbershop = async (barbershopId: string) => {
  return db.barbershop.findUnique({
    where: {
      id: barbershopId,
    },
    include: {
      services: true,
    },
  })
}
