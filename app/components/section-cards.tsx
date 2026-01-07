import { IconTrendingDown, IconTrendingUp, IconAlertCircle } from "@tabler/icons-react";

import { Badge } from "@/app/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/6 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 sm:px-6 *\:data-\[slot\=card\]\:bg-gradient-to-t *:data-[slot=card]:shadow-sm *:data-[slot=card]:transition-all *:data-[slot=card]:hover:shadow-md *:data-[slot=card]:hover:scale-[1.02] @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card transition-all hover:shadow-md border-border/50">
        <CardHeader>
          <CardDescription className="text-xs sm:text-sm">Faturamento Total</CardDescription>
          <CardTitle className="text-xl sm:text-2xl font-semibold tabular-nums @[260px]/card:text-2xl p-px">
            R$ 3.450.200,00
          </CardTitle>

        </CardHeader>

        {/* <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium text-green-600 dark:text-green-400">
            Crescimento este mês <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Comparado ao mês anterior
          </div>
        </CardFooter> */}

      </Card>
      <Card className="@container/card transition-all hover:shadow-md border-border/50">
        <CardHeader>
          <CardDescription className="text-xs sm:text-sm">Previsão Fechamento</CardDescription>
          <CardTitle className="text-xl sm:text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            R$ 5.100.000,00
          </CardTitle>

         {/* <CardAction>
            <Badge variant="outline" className="text-blue-600 dark:text-blue-400 border-blue-500/50">
              <IconTrendingUp />
              Baseado na média diária
            </Badge>
          </CardAction> */}

        </CardHeader>

        { /* <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium text-blue-600 dark:text-blue-400">
            Baseado na média diária <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Previsão de fechamento mensal
          </div>
        </CardFooter> */}

      </Card>
      <Card className="@container/card transition-all hover:shadow-md border-border/50">
        <CardHeader>
          <CardDescription className="text-xs sm:text-sm">Meta Mensal</CardDescription>
          <CardTitle className="text-xl sm:text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            68%
          </CardTitle>

          { /*<CardAction>
            <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/50">
              <IconTrendingUp />
              R$ 1.6M restante
            </Badge>
          </CardAction> */}

        </CardHeader>

        { /*<CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium text-amber-600 dark:text-amber-400">
            Progresso da meta <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Superando as metas estabelecidas</div>
        </CardFooter> */}

      </Card>
      <Card className="@container/card transition-all hover:shadow-md border-border/50">
        <CardHeader>
          <CardDescription className="text-xs sm:text-sm">Frota Ociosa</CardDescription>
          <CardTitle className="text-xl sm:text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            3 / 68
          </CardTitle>

          { /* <CardAction>
            <Badge variant="outline" className="text-red-600 dark:text-red-400 border-red-500/50">
              <IconTrendingDown />
              Atenção necessária
            </Badge>
          </CardAction> */}

        </CardHeader>
        {/*<CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium text-red-600 dark:text-red-400">
            Atenção necessária <IconAlertCircle className="size-4" />
          </div>
          <div className="text-muted-foreground">Veículos sem atividade no momento</div>
        </CardFooter>*/}
        
      </Card>
    </div>
  );
}
