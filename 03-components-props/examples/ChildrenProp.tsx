/**
 * React Children Prop 範例
 * 對比 Angular 的 <ng-content>（內容投影）
 */

import { ReactNode } from 'react';

// 基本 Children Prop
// Angular 對應: <ng-content></ng-content>
interface ContainerProps {
  children: ReactNode; // ReactNode 可以是任何可渲染的內容
  title?: string;
}

function Container({ children, title }: ContainerProps) {
  return (
    <div style={{ border: '2px solid #333', padding: '20px', margin: '10px' }}>
      {title && <h3>{title}</h3>}
      {children}
    </div>
  );
}

// 多個 Children（使用命名）
interface CardProps {
  header?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

function Card({ header, children, footer }: CardProps) {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
      {header && (
        <div style={{ background: '#f0f0f0', padding: '10px', borderBottom: '1px solid #ccc' }}>
          {header}
        </div>
      )}
      <div style={{ padding: '15px' }}>
        {children}
      </div>
      {footer && (
        <div style={{ background: '#f0f0f0', padding: '10px', borderTop: '1px solid #ccc' }}>
          {footer}
        </div>
      )}
    </div>
  );
}

// 函數作為 Children（Render Props 模式）
interface DataProviderProps {
  data: string[];
  children: (item: string, index: number) => ReactNode;
}

function DataProvider({ data, children }: DataProviderProps) {
  return (
    <div>
      {data.map((item, index) => (
        <div key={index}>{children(item, index)}</div>
      ))}
    </div>
  );
}

// 使用範例
function ChildrenPropExample() {
  return (
    <div>
      <h2>Children Prop 範例</h2>
      
      {/* 基本 Children */}
      <section>
        <h3>基本 Children（類似 ng-content）</h3>
        <Container title="標題">
          <p>這是容器的內容</p>
          <p>可以包含多個元素</p>
          <button>按鈕</button>
        </Container>
      </section>
      
      <hr />
      
      {/* 多個 Children */}
      <section>
        <h3>多個 Children（類似多個 ng-content）</h3>
        <Card
          header={<h4>卡片標題</h4>}
          footer={<button>操作按鈕</button>}
        >
          <p>這是卡片的主要內容</p>
          <p>可以包含任何內容</p>
        </Card>
      </section>
      
      <hr />
      
      {/* Render Props 模式 */}
      <section>
        <h3>Render Props 模式（函數作為 Children）</h3>
        <DataProvider data={['項目 1', '項目 2', '項目 3']}>
          {(item, index) => (
            <div style={{ padding: '5px', background: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
              {index + 1}. {item}
            </div>
          )}
        </DataProvider>
      </section>
      
      <hr />
      
      {/* 條件 Children */}
      <section>
        <h3>條件 Children</h3>
        <Container title="條件內容">
          {true && <p>這段內容會顯示</p>}
          {false && <p>這段內容不會顯示</p>}
          {(() => {
            const condition = true;
            if (condition) {
              return <p>動態生成的內容</p>;
            }
            return null;
          })()}
        </Container>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>說明：</h3>
        <ul>
          <li><strong>children prop</strong>：React 的特殊 prop，用於內容投影</li>
          <li><strong>類似 Angular 的 ng-content</strong>：允許組件接收並渲染子內容</li>
          <li><strong>類型</strong>：children 的類型是 ReactNode，可以是字串、元素、陣列等</li>
          <li><strong>Render Props</strong>：可以傳遞函數作為 children，實現更靈活的渲染邏輯</li>
        </ul>
      </div>
    </div>
  );
}

export default ChildrenPropExample;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-container',
//   template: `
//     <div style="border: 2px solid #333; padding: 20px; margin: 10px">
//       <h3 *ngIf="title">{{ title }}</h3>
//       <ng-content></ng-content>
//     </div>
//   `
// })
// export class ContainerComponent {
//   @Input() title?: string;
// }
//
// @Component({
//   selector: 'app-card',
//   template: `
//     <div style="border: 1px solid #ccc; border-radius: 8px; overflow: hidden">
//       <div *ngIf="header" style="background: #f0f0f0; padding: 10px; border-bottom: 1px solid #ccc">
//         <ng-content select="[slot=header]"></ng-content>
//       </div>
//       <div style="padding: 15px">
//         <ng-content></ng-content>
//       </div>
//       <div *ngIf="footer" style="background: #f0f0f0; padding: 10px; border-top: 1px solid #ccc">
//         <ng-content select="[slot=footer]"></ng-content>
//       </div>
//     </div>
//   `
// })
// export class CardComponent {
//   @Input() header?: string;
//   @Input() footer?: string;
// }
//
// // 使用
// @Component({
//   selector: 'app-parent',
//   template: `
//     <app-container title="標題">
//       <p>這是容器的內容</p>
//       <p>可以包含多個元素</p>
//       <button>按鈕</button>
//     </app-container>
//     
//     <app-card>
//       <h4 slot="header">卡片標題</h4>
//       <p>這是卡片的主要內容</p>
//       <button slot="footer">操作按鈕</button>
//     </app-card>
//   `
// })
// export class ParentComponent {}

