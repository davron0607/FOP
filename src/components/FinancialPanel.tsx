import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';

interface FinancialItem {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
  recurring?: boolean;
}

interface FinancialPanelProps {
  finances: {
    capex: FinancialItem[];
    opex: FinancialItem[];
  };
  budget: number;
  spent: number;
}

export default function FinancialPanel({ finances, budget, spent }: FinancialPanelProps) {
  const totalCapex = finances.capex.reduce((sum, item) => sum + item.amount, 0);
  const totalOpex = finances.opex.reduce((sum, item) => sum + item.amount, 0);
  const remaining = budget - spent;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Budget Overview</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${budget.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            Spent: ${spent.toLocaleString()} | Remaining: ${remaining.toLocaleString()}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full" 
              style={{ width: `${(spent / budget) * 100}%` }}
            ></div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">CAPEX</CardTitle>
          <Button size="sm" variant="outline">
            <Plus className="h-3 w-3" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalCapex.toLocaleString()}</div>
          <div className="space-y-1 mt-2">
            {finances.capex.slice(0, 2).map((item) => (
              <div key={item.id} className="flex justify-between text-xs">
                <span className="truncate">{item.description}</span>
                <span>${item.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">OPEX</CardTitle>
          <Button size="sm" variant="outline">
            <Plus className="h-3 w-3" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalOpex.toLocaleString()}</div>
          <div className="space-y-1 mt-2">
            {finances.opex.slice(0, 2).map((item) => (
              <div key={item.id} className="flex justify-between text-xs">
                <span className="truncate">{item.description}</span>
                <div className="flex items-center gap-1">
                  <span>${item.amount.toLocaleString()}</span>
                  {item.recurring && <Badge variant="secondary" className="text-xs">Monthly</Badge>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}