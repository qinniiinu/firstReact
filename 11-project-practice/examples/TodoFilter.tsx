/**
 * Todo 篩選組件
 * 對比 Angular 的篩選處理
 */

import { FilterType } from './types';

interface TodoFilterProps {
  filter: FilterType;
  onChange: (filter: FilterType) => void;
  stats: {
    total: number;
    active: number;
    completed: number;
  };
}

function TodoFilter({ filter, onChange, stats }: TodoFilterProps) {
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: `全部 (${stats.total})` },
    { value: 'active', label: `未完成 (${stats.active})` },
    { value: 'completed', label: `已完成 (${stats.completed})` }
  ];
  
  return (
    <div style={{
      display: 'flex',
      gap: '10px',
      marginBottom: '20px',
      padding: '10px',
      background: '#f8f9fa',
      borderRadius: '4px'
    }}>
      {filters.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          style={{
            padding: '8px 16px',
            fontSize: '14px',
            backgroundColor: filter === value ? '#007bff' : 'white',
            color: filter === value ? 'white' : '#333',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilter;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-todo-filter',
//   template: `
//     <div class="filter-buttons">
//       <button
//         *ngFor="let filter of filters"
//         [class.active]="currentFilter === filter.value"
//         (click)="onFilterChange.emit(filter.value)"
//       >
//         {{ filter.label }}
//       </button>
//     </div>
//   `
// })
// export class TodoFilterComponent {
//   @Input() currentFilter!: FilterType;
//   @Output() onFilterChange = new EventEmitter<FilterType>();
//   
//   filters = [
//     { value: 'all', label: '全部' },
//     { value: 'active', label: '未完成' },
//     { value: 'completed', label: '已完成' }
//   ];
// }

