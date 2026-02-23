/**
 * 表單驗證範例
 * 對比 Angular 的表單驗證
 */

import { useState } from 'react';

interface FormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  age?: string;
}

function FormValidation() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    age: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  
  // 驗證函數
  const validateEmail = (email: string): string | undefined => {
    if (!email) {
      return 'Email 為必填欄位';
    }
    if (!email.includes('@')) {
      return '請輸入有效的 Email 格式';
    }
    return undefined;
  };
  
  const validatePassword = (password: string): string | undefined => {
    if (!password) {
      return '密碼為必填欄位';
    }
    if (password.length < 6) {
      return '密碼長度至少 6 個字元';
    }
    return undefined;
  };
  
  const validateConfirmPassword = (confirmPassword: string, password: string): string | undefined => {
    if (!confirmPassword) {
      return '請確認密碼';
    }
    if (confirmPassword !== password) {
      return '密碼不一致';
    }
    return undefined;
  };
  
  const validateAge = (age: string): string | undefined => {
    if (!age) {
      return '年齡為必填欄位';
    }
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 100) {
      return '年齡必須在 18-100 之間';
    }
    return undefined;
  };
  
  // 驗證單一欄位
  const validateField = (name: string, value: string) => {
    let error: string | undefined;
    
    switch (name) {
      case 'email':
        error = validateEmail(value);
        break;
      case 'password':
        error = validatePassword(value);
        break;
      case 'confirmPassword':
        error = validateConfirmPassword(value, formData.password);
        break;
      case 'age':
        error = validateAge(value);
        break;
    }
    
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };
  
  // 驗證整個表單
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    newErrors.email = validateEmail(formData.email);
    newErrors.password = validatePassword(formData.password);
    newErrors.confirmPassword = validateConfirmPassword(formData.confirmPassword, formData.password);
    newErrors.age = validateAge(formData.age);
    
    setErrors(newErrors);
    
    return !Object.values(newErrors).some(error => error !== undefined);
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // 即時驗證（如果欄位已被觸碰過）
    if (touched[name]) {
      validateField(name, value);
    }
  };
  
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    // 失焦時驗證
    validateField(name, value);
  };
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // 標記所有欄位為已觸碰
    setTouched({
      email: true,
      password: true,
      confirmPassword: true,
      age: true
    });
    
    // 驗證整個表單
    if (validateForm()) {
      alert('表單驗證通過！');
      console.log('表單資料:', formData);
    } else {
      alert('請修正表單錯誤');
    }
  };
  
  return (
    <div>
      <h2>表單驗證範例</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Email 欄位 */}
        <div style={{ marginBottom: '15px' }}>
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="輸入 Email"
              style={{
                marginLeft: '10px',
                padding: '5px',
                border: errors.email && touched.email ? '2px solid red' : '1px solid #ccc'
              }}
            />
          </label>
          {errors.email && touched.email && (
            <p style={{ color: 'red', fontSize: '12px', margin: '5px 0 0 0' }}>
              {errors.email}
            </p>
          )}
        </div>
        
        {/* 密碼欄位 */}
        <div style={{ marginBottom: '15px' }}>
          <label>
            密碼:
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="輸入密碼（至少 6 個字元）"
              style={{
                marginLeft: '10px',
                padding: '5px',
                border: errors.password && touched.password ? '2px solid red' : '1px solid #ccc'
              }}
            />
          </label>
          {errors.password && touched.password && (
            <p style={{ color: 'red', fontSize: '12px', margin: '5px 0 0 0' }}>
              {errors.password}
            </p>
          )}
        </div>
        
        {/* 確認密碼欄位 */}
        <div style={{ marginBottom: '15px' }}>
          <label>
            確認密碼:
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="再次輸入密碼"
              style={{
                marginLeft: '10px',
                padding: '5px',
                border: errors.confirmPassword && touched.confirmPassword ? '2px solid red' : '1px solid #ccc'
              }}
            />
          </label>
          {errors.confirmPassword && touched.confirmPassword && (
            <p style={{ color: 'red', fontSize: '12px', margin: '5px 0 0 0' }}>
              {errors.confirmPassword}
            </p>
          )}
        </div>
        
        {/* 年齡欄位 */}
        <div style={{ marginBottom: '15px' }}>
          <label>
            年齡:
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="輸入年齡（18-100）"
              style={{
                marginLeft: '10px',
                padding: '5px',
                border: errors.age && touched.age ? '2px solid red' : '1px solid #ccc'
              }}
            />
          </label>
          {errors.age && touched.age && (
            <p style={{ color: 'red', fontSize: '12px', margin: '5px 0 0 0' }}>
              {errors.age}
            </p>
          )}
        </div>
        
        <button
          type="submit"
          style={{ padding: '10px 20px', marginTop: '10px' }}
        >
          提交表單
        </button>
      </form>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>驗證策略：</h3>
        <ul>
          <li><strong>即時驗證</strong>：輸入時驗證（僅在欄位被觸碰後）</li>
          <li><strong>失焦驗證</strong>：失去焦點時驗證</li>
          <li><strong>提交驗證</strong>：提交表單時驗證所有欄位</li>
        </ul>
        
        <h3>與 Angular 的對應：</h3>
        <ul>
          <li>Angular Validators → React 自定義驗證函數</li>
          <li>FormControl.errors → React errors 狀態</li>
          <li>FormControl.touched → React touched 狀態</li>
          <li>FormGroup.valid → React validateForm() 返回值</li>
        </ul>
      </div>
    </div>
  );
}

export default FormValidation;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-form-validation',
//   template: `
//     <form [formGroup]="form" (ngSubmit)="onSubmit()">
//       <div>
//         <label>
//           Email:
//           <input
//             formControlName="email"
//             [class.error]="form.get('email')?.invalid && form.get('email')?.touched"
//           />
//         </label>
//         <div *ngIf="form.get('email')?.invalid && form.get('email')?.touched">
//           <p *ngIf="form.get('email')?.errors?.['required']">Email 為必填欄位</p>
//           <p *ngIf="form.get('email')?.errors?.['email']">請輸入有效的 Email</p>
//         </div>
//       </div>
//       
//       <button type="submit" [disabled]="form.invalid">提交</button>
//     </form>
//   `
// })
// export class FormValidationComponent {
//   form = this.fb.group({
//     email: ['', [Validators.required, Validators.email]],
//     password: ['', [Validators.required, Validators.minLength(6)]]
//   });
//   
//   constructor(private fb: FormBuilder) {}
//   
//   onSubmit() {
//     if (this.form.valid) {
//       console.log(this.form.value);
//     }
//   }
// }

