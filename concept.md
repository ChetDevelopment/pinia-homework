# ស្គ្រីបថតវីដេអូប្រវែង ៣-៥ នាទី (ខ្មែរ)
## ប្រធានបទ៖ ពន្យល់ពីការប្រើប្រាស់ Pinia ក្នុង Project

---

### ផ្នែកទី ១៖ ការណែនាំ (៣០ វិនាទី)

សួស្តីបងប្អូន! ថ្ងៃនេះខ្ញុំនឹងបង្ហាញពី Project ដែលខ្ញុំបានប្រើ Pinia សម្រាប់ State Management ក្នុង Vue.js។

Project នេះមាន 5 Exercises គឺ Counter, User, Todo List, Shopping Cart, និង Theme។
Exercise ទាំងអស់នេះប្រើ Pinia Store ដើម្បីគ្រប់គ្រងទិន្នន័យ។

---

### ផ្នែកទី ២៖ Pinia ដំណើរការយ៉ាងដូចម្តេច? (១ នាទី)

Pinia គឺជា Library សម្រាប់ State Management។
វាដំណើរការដោយបង្កើត Store ដែលជាកន្លែងផ្ទុកទិន្នន័យរួម។
Store មួយមាន 3 ផ្នែកសំខាន់ៗ៖

**ទីមួយ State** — ជាទិន្នន័យដែលយើងចង់រក្សាទុក។
ឧទាហរណ៍ ក្នុង Counter Store យើងមាន `count` ដែលជា `ref(0)`។

**ទីពីរ Getter** — ជាតម្លៃដែលគណនាចេញពី State។
ឧទាហរណ៍ `doubleCount` គឺ `computed` ដែលយក `count` គុណនឹង 2។

**ទីបី Action** — ជា Function សម្រាប់កែប្រែ State។
ឧទាហរណ៍ `increment()` បង្កើន `count` មួយឯកតា។

ចំណុចសំខាន់៖ Pinia ប្រើ Composition API មានន័យថាយើងសរសេរ Store ដោយប្រើ `ref()`, `computed()` និង function ធម្មតា។ វាមិនប្រើ `this` ដូច Vuex ទេ។

---

### ផ្នែកទី ៣៖ ការដំឡើង Pinia (៣០ វិនាទី)

[Show terminal + main.js]

ដំបូងខ្ញុំដំឡើង Pinia តាមរយៈ npm ដោយប្រើពាក្យបញ្ជា `npm install pinia`។
បន្ទាប់មកខ្ញុំ Import `createPinia` ក្នុង `main.js` ហើយ Register វាជាមួយ Vue App៖

```js
import { createPinia } from 'pinia'
const app = createApp(App)
app.use(createPinia())
```

នេះជាការត្រូវការដើម្បីឱ្យ Component ទាំងអស់អាចប្រើ Store បាន។

ខ្ញុំក៏បានរៀបចំ Folder Structure ដោយដាក់ Store ទាំងអស់ក្នុង `src/stores/` ដូចជា៖
- `src/stores/counter.js`
- `src/stores/user.js`
- `src/stores/todo.js`
- `src/stores/cart.js`
- `src/stores/theme.js`

---

### ផ្នែកទី ៤៖ របៀបដែល Component ប្រើ Store (១ នាទី)

[Show CounterEx.vue]

ឥឡូវខ្ញុំនឹងពន្យល់ពីរបៀបដែល Component ប្រើ Store។

យក CounterEx.vue ជាឧទាហរណ៍៖

```vue
<script setup>
import { useCounterStore } from '../stores/counter'
const counter = useCounterStore()
</script>
```

ជំហានទី 1: Import `useCounterStore` ពី File Store។
ជំហានទី 2: ហៅ Function `useCounterStore()` ដើម្បីទទួល Store Instance។

ពេលយើងមាន Store ហើយ យើងអាច៖

- **អាន State** ដោយ `counter.count`
- **អាន Getter** ដោយ `counter.doubleCount`
- **ហៅ Action** ដោយ `counter.increment()`

ក្នុង Template យើងសរសេរ៖

```html
<p>{{ counter.count }}</p>
<p>{{ counter.doubleCount }}</p>
<button @click="counter.increment()">Increment</button>
```

អ្វីដែលសំខាន់៖ Pinia ធ្វើឱ្យទិន្នន័យ Reactive ដោយស្វ័យប្រវត្តិ។
នៅពេលយើងចុច Increment `count` កើនឡើង Template ក៏ប្តូរតាមភ្លាមៗ។
យើងមិនចាំបាច់សរសេរកូដបន្ថែមដើម្បីឱ្យ UI Update ទេ។

---

### ផ្នែកទី ៥៖ ការប្រើ Pinia ក្នុង Exercise នីមួយៗ (១ នាទី ៣០ វិនាទី)

**Counter Store** — សាមញ្ញបំផុត។
បង្ហាញពី State, Getter, Action ជាមូលដ្ឋាន។

**User Store** — បង្ហាញពីការប្រើ `v-model` ភ្ជាប់ជាមួយ Store ផ្ទាល់។
ពេលអ្នកប្រើវាយក្នុង Input State ក៏ប្តូរភ្លាម។

**Todo Store** — បង្ហាញពីការគ្រប់គ្រង Array ក្នុង State។
មាន Getter ច្រើនដូចជា `completedTodos`, `pendingTodos`, `totalTodos`។
Getter នីមួយៗគណនាចេញពី State `todos`។

**Shopping Cart Store** — បង្ហាញពីការប្រើ Store ពីរៗដែលទាក់ទងគ្នា។
State `products` និង `cart` នៅក្នុង Store តែមួយ។
Getter `totalItems` និង `totalPrice` គណនាពី Cart។
Action `addToCart` ពិនិត្យមើលថាតើទំនិញមានក្នុង Cart ហើយឬនៅ។
បើមានវានឹងបង្កើន Quantity បើគ្មានវានឹងបន្ថែមជាថ្មី។

**Theme Store** — បង្ហាញពីការប្រើ Pinia ជាមួយ Global Effect។
ក្នុង `App.vue` ខ្ញុំ Watch `theme.darkMode` ហើយប្តូរ CSS Variable លើ `<html>` ទាំងមូល។
Component ផ្សេងៗក៏ប្តូរពណ៌តាមដោយស្វ័យប្រវត្តិ។

---

### ផ្នែកទី ៦៖ ការចែករំលែកទិន្នន័យរវាង Component (៣០ វិនាទី)

ចំណុចសំខាន់មួយទៀត៖ Pinia អនុញ្ញាតឱ្យយើងចែករំលែកទិន្នន័យរវាង Component ផ្សេងៗគ្នាបានដោយងាយ។

ឧទាហរណ៍៖ បើយើងមាន Navbar ដែលចង់បង្ហាញចំនួនទំនិញក្នុង Cart
យើងគ្រាន់តែហៅ `useCartStore()` ក្នុង Navbar ដើម្បីអាន `totalItems`។
យើងមិនចាំបាច់ Pass Props ឬ Emit Events ទេ។

នេះជាអត្ថប្រយោជន៍ធំរបស់ State Management។

---

### ផ្នែកទី ៧៖ សន្និដ្ឋាន (១៥ វិនាទី)

សរុបមក ខ្ញុំបានប្រើ Pinia ដើម្បី៖
- បង្កើត Store ចំនួន ៥
- គ្រប់គ្រង State, Getter, Action ក្នុង Store នីមួយៗ
- ភ្ជាប់ Store ជាមួយ Component តាមរយៈ `useXxxStore()`
- ចែករំលែកទិន្នន័យរវាង Component ដោយមិនបាច់ Props

Pinia ងាយស្រួលប្រើ ស្អាត និងមានថាមពល។ ខ្ញុំសូមណែនាំឱ្យប្រើវាក្នុង Vue 3 Project។

អរគុណសម្រាប់ការទស្សនា!

---

### Bonus: ពាក្យគន្លឹះសម្រាប់ពន្យល់ Code ត្រង់ៗ

| សួរ | ឆ្លើយ |
|------|--------|
| ហេតុអ្វីបានជាប្រើ Pinia? | ដើម្បីគ្រប់គ្រង State រួម កុំឱ្យ Props Drilling |
| State ជាអ្វី? | ទិន្នន័យដែលរក្សាទុកក្នុង Store ដូចជា count, todos |
| Getter ជាអ្វី? | តម្លៃដែលគណនាចេញពី State ដូចជា doubleCount |
| Action ជាអ្វី? | Function សម្រាប់កែប្រែ State |
| Component ប្រើ Store យ៉ាងដូចម្តេច? | Import useXxxStore ហើយហៅវា |
| Composition API ជាអ្វី? | ការសរសេរដោយប្រើ `ref()`, `computed()`, function |
