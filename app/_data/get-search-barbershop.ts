import "server-only"
import { db } from "../_lib/prisma"

interface GetSearchBarbershopProps {
  title?: string
  service?: string
}

export const getSearchBarbershop = async ({
  title,
  service,
}: GetSearchBarbershopProps) => {
  return db.barbershop.findMany({
    where: {
      OR: [
        title
          ? {
              name: {
                contains: title,
                mode: "insensitive",
              },
            }
          : {
              services: {
                some: {
                  name: {
                    contains: service,
                    mode: "insensitive",
                  },
                },
              },
            },
      ],
    },
  })
}
