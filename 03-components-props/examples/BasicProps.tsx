/**
 * React Props 基本範例
 * 對比 Angular 的 @Input()
 */

// 定義 Props 介面（類似 Angular 的 @Input() 類型定義）
interface UserCardProps {
  name: string;
  age: number;
  email?: string; // 可選屬性
}

// 函數式組件接收 props
// Angular 對應: @Input() name!: string; @Input() age!: number;
function UserCard({ name, age, email }: UserCardProps) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <h3>{name}</h3>
      <p>年齡: {age}</p>
      {email && <p>Email: {email}</p>}
    </div>
  );
}

// 父組件使用子組件
function BasicPropsExample() {
  const userName = '張三';
  const userAge = 25;
  const userEmail = 'zhang@example.com';
  
  return (
    <div>
      <h2>基本 Props 範例</h2>
      
      {/* 傳遞 props（類似 Angular 的屬性綁定） */}
      {/* Angular: <app-user-card [name]="userName" [age]="userAge" [email]="userEmail"></app-user-card> */}
      <UserCard name={userName} age={userAge} email={userEmail} />
      
      {/* 不傳遞可選屬性 */}
      <UserCard name="李四" age={30} />
      
      {/* 使用展開運算子傳遞 props */}
      <UserCard {...{ name: '王五', age: 28, email: 'wang@example.com' }} />
    </div>
  );
}

export default BasicPropsExample;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// // 子組件
// @Component({
//   selector: 'app-user-card',
//   template: `
//     <div style="border: 1px solid #ccc; padding: 10px; margin: 10px">
//       <h3>{{ name }}</h3>
//       <p>年齡: {{ age }}</p>
//       <p *ngIf="email">Email: {{ email }}</p>
//     </div>
//   `
// })
// export class UserCardComponent {
//   @Input() name!: string;
//   @Input() age!: number;
//   @Input() email?: string; // 可選屬性
// }
//
// // 父組件
// @Component({
//   selector: 'app-basic-props',
//   template: `
//     <div>
//       <h2>基本 Input 範例</h2>
//       <app-user-card
//         [name]="userName"
//         [age]="userAge"
//         [email]="userEmail"
//       ></app-user-card>
//       <app-user-card [name]="'李四'" [age]="30"></app-user-card>
//     </div>
//   `
// })
// export class BasicPropsComponent {
//   userName = '張三';
//   userAge = 25;
//   userEmail = 'zhang@example.com';
// }

