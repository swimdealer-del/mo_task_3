import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface NumberWidgetProps {
  initialValue: number;
}

const NumberWidget: React.FC<NumberWidgetProps> = ({ initialValue }) => {
  const [value, setValue] = useState(initialValue);

  const getButtonVariant = (num: number): 'default' | 'destructive' | 'secondary' | 'outline' => {
    if (num < 0) return 'destructive';
    if (num < 50) return 'secondary';
    if (num < 100) return 'default';
    return 'default'; // для значений >= 100 используем акцентный цвет
  };

  const getButtonClass = (num: number) => {
    if (num >= 100) return 'bg-orange-600 hover:bg-orange-700 text-white';
    return '';
  };

  const transformValue = (num: number): string => {
    return `Результат: ${(num * 2.5 + 10).toFixed(2)}`;
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm overflow-hidden">
      {/* Заголовок виджета */}
      <div className="px-6 pt-6 pb-4 border-b border-zinc-100 dark:border-zinc-800">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          Виджет: <span className="text-zinc-500 dark:text-zinc-400">{initialValue}</span>
        </h2>
      </div>

      {/* Основное содержимое */}
      <div className="p-6 space-y-6">
        <div>
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2 block">
            Введите новое значение
          </label>
          <Textarea
            value={value}
            onChange={(e) => setValue(Number(e.target.value) || 0)}
            placeholder="Введите число..."
            className="resize-y min-h-[100px] text-lg font-medium"
          />
        </div>

        <Button
          variant={getButtonVariant(value)}
          className={`w-full h-14 text-base font-semibold transition-all ${getButtonClass(value)}`}
        >
          Текущее значение: {value}
        </Button>

        <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-5 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">Преобразованное значение</p>
          <p className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">
            {transformValue(value)}
          </p>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">
            Интеллектуальные виджеты
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Разработка интеллектуальных интерфейсов — лабораторная работа
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <NumberWidget initialValue={1} />
          <NumberWidget initialValue={100} />
          <NumberWidget initialValue={123} />
          <NumberWidget initialValue={444} />
        </div>
      </div>
    </div>
  );
}

export default App;