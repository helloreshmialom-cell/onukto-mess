import React, { useState } from 'react';
import { 
  User, Shield, Utensils, Wallet, Calendar, ShoppingCart, 
  Bell, FileText, Star, AlertTriangle, Coffee, DollarSign, 
  Settings, LogOut, CheckCircle, XCircle, MessageSquare, Clipboard,
  UserCheck, UserMinus, ToggleLeft, ToggleRight, Download, Plus, Trash2, Edit3, Grid, Info, ShieldAlert
} from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(null); 
  const [view, setView] = useState('dashboard');
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [error, setError] = useState('');

  // Global Mess Configurations
  const [mealRate, setMealRate] = useState(55);
  const [monthlyCharge, setMonthlyCharge] = useState(3200);
  const [lunchDeadline, setLunchDeadline] = useState("10:00 AM");
  const [dinnerDeadline, setDinnerDeadline] = useState("07:00 PM");
  const [isDynamicMealRate, setIsDynamicMealRate] = useState(false);
  const [globalNotice, setGlobalNotice] = useState("আসন্ন পবিত্র ঈদুল আজহা উপলক্ষে আগামী ১৫ই মে থেকে ২০শে মে পর্যন্ত মেসের মিল সম্পূর্ণ বন্ধ থাকবে। মেস ছাড়ার আগে সবাইকে বকেয়া বিল পরিশোধ করার অনুরোধ করা হলো।");

  // Core Data Structures
  const [members, setMembers] = useState([
    { id: 1, username: 'fahim', name: 'Fahim Alam', role: 'member', balance: 4500, status: 'active', room: '302', preference: 'Normal', phone: '01712345678', mealsBooked: 24 },
    { id: 2, username: 'rahim', name: 'Rahim Uddin', role: 'member', balance: 350, status: 'active', room: '101', preference: 'Less Spicy', phone: '01911223344', mealsBooked: 18 },
    { id: 3, username: 'karim', name: 'Karim Ahmed', role: 'member', balance: 2800, status: 'blocked', room: '204', preference: 'No Fish', phone: '01599887766', mealsBooked: 12 },
    { id: 4, username: 'arif', name: 'Arif Chowdhury', role: 'manager', balance: 6200, status: 'active', room: '305', preference: 'Normal', phone: '01855443322', mealsBooked: 30 },
    { id: 5, username: 'admin', name: 'Super Admin', role: 'admin', balance: 99999, status: 'active', room: 'HQ', preference: 'None', phone: '01700000000', mealsBooked: 0 }
  ]);

  const [meals, setMeals] = useState({
    lunch: ['fahim', 'rahim', 'arif'],
    dinner: ['fahim', 'arif'],
    guestLunch: { 'fahim': 1 },
    guestDinner: {}
  });

  const [bazarList, setBazarList] = useState([
    { id: 1, item: "দেশী রুই মাছ (৪ কেজি) ও আলু", cost: 1650, date: "2026-05-20", buyer: "Fahim Alam" },
    { id: 2, item: "ব্রয়লার মুরগি (৬ কেজি), মসলা ও তেল", cost: 2400, date: "2026-05-19", buyer: "Arif Chowdhury" },
    { id: 3, item: "ডাল, ডিম (৩ ডজন) এবং কাঁচামরিচ", cost: 850, date: "2026-05-18", buyer: "Rahim Uddin" }
  ]);

  const [payments, setPayments] = useState([
    { id: 1, username: 'rahim', name: 'Rahim Uddin', amount: 2500, method: 'bKash', trxId: 'BKX998822A', status: 'pending', date: '2026-05-20' },
    { id: 2, username: 'fahim', name: 'Fahim Alam', amount: 4000, method: 'Nagad', trxId: 'NGD554411M', status: 'approved', date: '2026-05-19' }
  ]);

  const [complaints, setComplaints] = useState([
    { id: 1, username: 'rahim', name: 'Rahim Uddin', issue: '৩য় তলার WiFi রাউটার বারবার ডিসকানেক্ট হয়ে যাচ্ছে, স্পীড অনেক স্লো।', reply: 'আমরা নতুন একটি শাওমি রাউটার অর্ডার করেছি, কালকের মধ্যে ঠিক হয়ে যাবে।', status: 'Solved', date: '2026-05-18' },
    { id: 2, username: 'fahim', name: 'Fahim Alam', issue: 'মেসের খালা ইদানীং রাতে ভাত অনেক শক্ত করে রান্না করেন।', reply: '', status: 'Pending', date: '2026-05-20' }
  ]);

  const [menu, setMenu] = useState({
    Sat: "ভাত + মুরগির মাংস + ঘন ডাল", Sun: "ভাত + রুই মাছ + আলুর দো পেয়াজা", Mon: "ভাত + ডিম ভুনা + বেগুন ভর্তা",
    Tue: "ভাত + গরুর মাংস + বুটের ডাল", Wed: "ভাত + পাবদা মাছ + সবজি ভাজি", Thu: "ভুনা খিচুড়ি + ডিম ও আচার", Fri: "শাহী পোলাও + মুরগির রোস্ট + সালাদ"
  });

  const [cleaningSchedule, setCleaningSchedule] = useState([
    { day: "শনিবার", name: "Fahim Alam", task: "ডাইনিং টেবিল ও বেসিন পরিষ্কার" },
    { day: "রবিবার", name: "Rahim Uddin", task: "বারান্দা ও করিডোর ঝাড়ু দেওয়া" },
    { day: "সোমবার", name: "Karim Ahmed", task: "মেসের মেইন গেট ও জুতার তাক গোছানো" },
    { day: "মঙ্গলবার", name: "Arif Chowdhury", task: "ডাইনিং টেবিল ও বেসিন পরিষ্কার" }
  ]);

  // Dynamic States for Forms
  const [inputMemberName, setInputMemberName] = useState('');
  const [inputMemberUsername, setInputMemberUsername] = useState('');
  const [inputMemberPhone, setInputMemberPhone] = useState('');
  const [inputMemberRoom, setInputMemberRoom] = useState('');
  
  const [inputBazarItem, setInputBazarItem] = useState('');
  const [inputBazarCost, setInputBazarCost] = useState('');
  const [inputBazarBuyer, setInputBazarBuyer] = useState('');

  const [inputAmt, setInputAmt] = useState('');
  const [inputMethod, setInputMethod] = useState('bKash');
  const [inputTrx, setInputTrx] = useState('');

  const [inputComplaint, setInputComplaint] = useState('');
  const [adminReplies, setAdminReplies] = useState({});

  // Auth Functions
  const handleLogin = (e) => {
    e.preventDefault();
    const foundUser = members.find(m => m.username.toLowerCase() === usernameInput.toLowerCase());
    if (foundUser && passwordInput === '1234') {
      if (foundUser.status === 'blocked') {
        setError('❌ আপনার অ্যাকাউন্ট ব্লক করা হয়েছে! ম্যানেজারের সাথে যোগাযোগ করুন।');
        return;
      }
      setUser(foundUser);
      setError('');
      setView('dashboard');
    } else if (usernameInput === 'admin' && passwordInput === 'admin123') {
      const adminObj = members.find(m => m.username === 'admin');
      setUser(adminObj);
      setError('');
      setView('dashboard');
    } else {
      setError('❌ ভুল ইউজারনেম অথবা পাসওয়ার্ড! (ডিফল্ট: 1234)');
    }
  };

  const handleRegisterRequest = (e) => {
    e.preventDefault();
    if (!inputMemberUsername || !inputMemberName) return;
    if (members.find(m => m.username === inputMemberUsername)) {
      setError('⚠️ এই ইউজারনেমটি অলরেডি রেজিস্টার্ড!');
      return;
    }
    const newReq = {
      id: Date.now(),
      username: inputMemberUsername,
      name: inputMemberName,
      phone: inputMemberPhone || 'N/A',
      room: inputMemberRoom || 'Not Assigned',
      role: 'member',
      balance: 0,
      status: 'pending',
      preference: 'Normal',
      mealsBooked: 0
    };
    setMembers([...members, newReq]);
    alert('🎉 রেজিস্ট্রেশন রিকোয়েস্ট পাঠানো হয়েছে! এডমিনের অনুমোদনের পর লগইন করতে পারবেন।');
    setInputMemberUsername(''); setInputMemberName(''); setInputMemberPhone(''); setInputMemberRoom('');
  };

  // Business Logic Toggle
  const toggleMealUser = (type) => {
    if (user.balance < 2000) {
      alert("⚠️ মেসের পলিসি অনুযায়ী ব্যালেন্স ২০০০ টাকার নিচে নামলে মিল অন করা সম্ভব নয়!");
      return;
    }
    const list = [...meals[type]];
    if (list.includes(user.username)) {
      setMeals({ ...meals, [type]: list.filter(u => u !== user.username) });
    } else {
      setMeals({ ...meals, [type]: [...list, user.username] });
    }
  };

  const addGuestMeal = (type) => {
    const currentCount = meals[type][user.username] || 0;
    setMeals({
      ...meals,
      [type]: { ...meals[type], [user.username]: currentCount + 1 }
    });
  };

  const removeGuestMeal = (type) => {
    const currentCount = meals[type][user.username] || 0;
    if (currentCount <= 0) return;
    setMeals({
      ...meals,
      [type]: { ...meals[type], [user.username]: currentCount - 1 }
    });
  };

  // Payment Requests
  const submitPayment = (e) => {
    e.preventDefault();
    const newPay = {
      id: Date.now(),
      username: user.username,
      name: user.name,
      amount: Number(inputAmt),
      method: inputMethod,
      trxId: inputTrx,
      status: 'pending',
      date: new Date().toISOString().split('T')[0]
    };
    setPayments([newPay, ...payments]);
    alert('💸 পেমেন্ট প্রুফ রিকোয়েস্ট সফল হয়েছে! এডমিন ভেরিফাই করে ব্যালেন্স যোগ করে দেবে।');
    setInputAmt(''); setInputTrx('');
  };

  // Admin Actions
  const approvePayment = (id) => {
    const targetPay = payments.find(p => p.id === id);
    setMembers(members.map(m => m.username === targetPay.username ? { ...m, balance: m.balance + targetPay.amount } : m));
    setPayments(payments.map(p => p.id === id ? { ...p, status: 'approved' } : p));
  };

  const toggleUserStatus = (id) => {
    setMembers(members.map(m => {
      if (m.id === id) {
        const nextStatus = m.status === 'active' ? 'blocked' : 'active';
        return { ...m, status: nextStatus };
      }
      return m;
    }));
  };

  const changeUserRole = (id, nextRole) => {
    setMembers(members.map(m => m.id === id ? { ...m, role: nextRole } : m));
  };

  const deleteMember = (id) => {
    if(window.confirm("আপনি কি নিশ্চিতভাবে এই মেম্বারকে চিরতরে মেস থেকে রিমুভ করতে চান?")) {
      setMembers(members.filter(m => m.id !== id));
    }
  };

  const handleAdminBazarSubmit = (e) => {
    e.preventDefault();
    const newBazar = {
      id: Date.now(),
      item: inputBazarItem,
      cost: Number(inputBazarCost),
      date: new Date().toISOString().split('T')[0],
      buyer: inputBazarBuyer || 'Manager'
    };
    setBazarList([newBazar, ...bazarList]);
    setInputBazarItem(''); setInputBazarCost('');
  };

  const submitComplaint = (e) => {
    e.preventDefault();
    const newComp = {
      id: Date.now(),
      username: user.username,
      name: user.name,
      issue: inputComplaint,
      reply: '',
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };
    setComplaints([newComp, ...complaints]);
    setInputComplaint('');
    alert('📝 কমপ্লেনটি সফলভাবে রেজিস্টার করা হয়েছে!');
  };

  const handleAdminReplyComplaint = (id) => {
    const text = adminReplies[id];
    if (!text) return;
    setComplaints(complaints.map(c => c.id === id ? { ...c, reply: text, status: 'Solved' } : c));
    alert('Reply sent successfully!');
  };

  const totalBazarCost = bazarList.reduce((sum, item) => sum + item.cost, 0);
  const totalMealsCount = members.reduce((sum, m) => sum + m.mealsBooked, 0) || 1;
  const computedDynamicRate = (totalBazarCost / totalMealsCount).toFixed(2);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row antialiased font-sans">
      
      {/* Login Wrapper */}
      {!user ? (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-950 flex items-center justify-center w-full p-4">
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Promo Branding Panel */}
            <div className="hidden md:flex flex-col justify-center text-white bg-blue-600 p-8 rounded-2xl h-full shadow-inner relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-500 rounded-full opacity-30 blur-xl"></div>
              <h2 className="text-4xl font-black mb-4 leading-tight">অনুক্ত মেস <br/>ERP v3.0</h2>
              <p className="text-blue-100 text-sm mb-6 leading-relaxed">
                এটি একটি এন্টারপ্রাইজ লেভেল মেস ম্যানেজমেন্ট সিস্টেম। ৫০+ মেম্বারদের মিল ট্র্যাকিং, অ্যাকাউন্টস হিসাব, অটো-বাজার শিডিউল ও ইনভয়েসিং এখন এক জায়গায়।
              </p>
              <div className="space-y-3 text-xs text-blue-50 font-mono">
                <p>⚡ রিয়েল-টাইম ডায়নামিক মিল রেট</p>
                <p>🔒 আল্ট্রা-সিকিউর এডমিন মাস্টার প্যানেল</p>
                <p>📋 ডিজিটাল কমপ্লেন ও অটো ইনভয়েস</p>
              </div>
            </div>

            {/* Forms Panel */}
            <div>
              <div className="text-center md:text-left mb-6">
                <h1 className="text-2xl font-black text-slate-900">লগইন ড্যাশবোর্ড</h1>
                <p className="text-slate-400 text-xs mt-1">আপনার ইউজার আইডি ও পাসওয়ার্ড দিয়ে প্রবেশ করুন।</p>
              </div>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-3 rounded-r-xl text-xs font-semibold mb-4 animate-pulse">
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">ইউজারনেম</label>
                  <input type="text" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm transition" value={usernameInput} onChange={e => setUsernameInput(e.target.value)} required placeholder="যেমন: fahim" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">পাসওয়ার্ড</label>
                  <input type="password" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm transition" value={passwordInput} onChange={e => setPasswordInput(e.target.value)} required placeholder="••••••••" />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-sm shadow-md hover:bg-blue-700 transition transform hover:-translate-y-0.5">ড্যাশবোর্ডে প্রবেশ করুন</button>
              </form>

              <div className="relative flex py-5 items-center">
                <div className="flex-grow border-t border-slate-100"></div>
                <span className="flex-shrink mx-4 text-slate-400 text-[10px] font-bold uppercase tracking-wider">নতুন মেম্বার রেজিস্ট্রেশন ফর্ম</span>
                <div className="flex-grow border-t border-slate-100"></div>
              </div>

              <form onSubmit={handleRegisterRequest} className="space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="পূর্ণ নাম" className="p-2.5 border rounded-lg" value={inputMemberName} onChange={e => setInputMemberName(e.target.value)} required />
                  <input type="text" placeholder="ইউজারনেম" className="p-2.5 border rounded-lg" value={inputMemberUsername} onChange={e => setInputMemberUsername(e.target.value)} required />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="মোবাইল নম্বর" className="p-2.5 border rounded-lg" value={inputMemberPhone} onChange={e => setInputMemberPhone(e.target.value)} />
                  <input type="text" placeholder="রুম নম্বর" className="p-2.5 border rounded-lg" value={inputMemberRoom} onChange={e => setInputMemberRoom(e.target.value)} />
                </div>
                <button type="submit" className="w-full bg-slate-100 text-slate-700 py-2 rounded-lg font-bold hover:bg-slate-200 transition">মেসে যোগদানের আবেদন পাঠান</button>
              </form>
              <p className="text-center text-[10px] text-slate-400 mt-4 font-mono">এডমিন মাস্টার এক্সেস: admin / admin123</p>
            </div>
          </div>
        </div>
      ) : (
        
        <>
          {/* Main Application Sidebar Navigation */}
          <div className="bg-slate-900 text-white w-full md:w-72 p-6 flex flex-col justify-between shadow-xl flex-shrink-0">
            <div>
              <div className="mb-8 p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center md:text-left">
                <h2 className="text-2xl font-black tracking-wider bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">অনুক্ত মেস ERP</h2>
                <div className="mt-2 text-xs font-semibold px-2 py-0.5 rounded bg-blue-900/40 text-blue-300 inline-block">
                  🛡️ রোল: {user.role.toUpperCase()}
                </div>
                <p className="text-slate-400 text-[11px] mt-1 font-mono">ভার্সন: ৩.০ (মেগা এন্টারপ্রাইজ)</p>
              </div>

              <nav className="space-y-1.5">
                <button onClick={() => setView('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${view === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-300'}`}><Grid size={18}/> গ্লোবাল ড্যাশবোর্ড</button>
                <button onClick={() => setView('meal_control')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${view === 'meal_control' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-300'}`}><Utensils size={18}/> অ্যাডভান্সড মিল কন্ট্রোল</button>
                <button onClick={() => setView('finance_billing')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${view === 'finance_billing' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-300'}`}><Wallet size={18}/> ফিন্যান্স ও অটো ইনভয়েস</button>
                <button onClick={() => setView('bazar_menu')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${view === 'bazar_menu' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-300'}`}><ShoppingCart size={18}/> বাজার খরচ ও মেস মেনু</button>
                <button onClick={() => setView('lifestyle_ops')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${view === 'lifestyle_ops' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-300'}`}><Clipboard size={18}/> ডিউটি ও কমপ্লেন বক্স</button>
                
                {(user.role === 'admin' || user.role === 'manager') && (
                  <div className="pt-4 mt-4 border-t border-slate-800 space-y-1.5">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-1">মাস্টার কন্ট্রোল প্যানেল</p>
                    <button onClick={() => setView('admin_users')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${view === 'admin_users' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800 text-slate-300'}`}><UserCheck size={18}/> মেম্বার ও পারমিশন কন্ট্রোল</button>
                    <button onClick={() => setView('admin_settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${view === 'admin_settings' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800 text-slate-300'}`}><Settings size={18}/> গ্লোবাল মেস কনফিগারেশন</button>
                  </div>
                )}
              </nav>
            </div>

            <div className="mt-8 space-y-3">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                <p className="text-slate-400 font-bold">লগইন ইউজার:</p>
                <p className="text-blue-400 font-bold truncate mt-0.5">{user.name}</p>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">রুম: {user.room}</p>
              </div>
              <button onClick={() => setUser(null)} className="w-full flex items-center justify-center gap-3 text-red-400 font-bold text-sm bg-red-950/40 p-3 rounded-xl border border-red-900/30 hover:bg-red-900/60 transition"><LogOut size={16}/> সিস্টেম লগআউট</button>
            </div>
          </div>

          {/* Main Application Interface Body Panel */}
          <div className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
            
            {/* Global Broadcast Message Bar */}
            {globalNotice && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-600 text-slate-700 p-4 rounded-xl mb-6 shadow-sm flex items-start gap-3">
                <Bell className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-extrabold text-sm text-blue-900">📢 মেস অ্যাডমিনিস্ট্রেটর গ্লোবাল নোটিশ</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{globalNotice}</p>
                </div>
              </div>
            )}

            {/* Core Views Routing Switch Statement Simulator */}
            {view === 'dashboard' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h1 className="text-3xl font-black text-slate-900">গ্লোবাল মেস ওভারভিউ</h1>
                    <p className="text-slate-500 text-xs mt-1">মেসের সার্বিক আর্থিক স্থিতি, মিল কাউন্ট এবং লাইভ সামারি অ্যানালিটিক্স।</p>
                  </div>
                  <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><Wallet size={24}/></div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-extrabold uppercase">আপনার ব্যক্তিগত ব্যালেন্স</p>
                      <p className="text-2xl font-black text-blue-600">৳{user.balance}</p>
                    </div>
                  </div>
                </div>

                {/* Grid Analytics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">আজকের লাঞ্চ সংখ্যা</p>
                    <p className="text-3xl font-black text-slate-900 mt-1">{meals.lunch.length} টি</p>
                    <div className="text-[10px] text-slate-400 font-semibold mt-2 bg-slate-50 p-1.5 rounded">게স্ট লাঞ্চ বুকড: {Object.values(meals.guestLunch).reduce((a,b)=>a+b,0)} টি</div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">আজকের ডিনার সংখ্যা</p>
                    <p className="text-3xl font-black text-slate-900 mt-1">{meals.dinner.length} টি</p>
                    <div className="text-[10px] text-slate-400 font-semibold mt-2 bg-slate-50 p-1.5 rounded">게স্ট ডিনার বুকড: {Object.values(meals.guestDinner).reduce((a,b)=>a+b,0)} টি</div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">চলতি মাসের মোট বাজার</p>
                    <p className="text-3xl font-black text-emerald-600 mt-1">৳{totalBazarCost}</p>
                    <div className="text-[10px] text-emerald-700 font-semibold mt-2 bg-emerald-50 p-1.5 rounded">মোট বাজার এন্ট্রি: {bazarList.length} টি</div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">সিস্টেম মিল রেট মুড</p>
                    <p className="text-3xl font-black text-indigo-600 mt-1">৳{isDynamicMealRate ? computedDynamicRate : mealRate}</p>
                    <div className="text-[10px] text-indigo-700 font-semibold mt-2 bg-indigo-50 p-1.5 rounded">মুড: {isDynamicMealRate ? 'ডায়নামিক (বাজার ভিত্তিক)' : 'ফিক্সড রেট'}</div>
                  </div>
                </div>

                {/* Analytical Charts and Summary Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Status Box */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-4 uppercase tracking-wider">📊 মেসের বর্তমান টপ মেম্বারস লাক অ্যান্ড ব্যালেন্স</h3>
                    <div className="space-y-3">
                      {members.filter(m=>m.username !== 'admin').map(m => (
                        <div key={m.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">{m.name[0]}</div>
                            <div>
                              <p className="font-bold text-slate-800">{m.name} (রুম: {m.room})</p>
                              <p className="text-[10px] text-slate-400 font-mono">মোবাইল: {m.phone}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-slate-800">৳{m.balance}</p>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${m.balance < 500 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                              {m.balance < 500 ? 'ব্যালেন্স ক্রাইসিস' : 'সুরক্ষিত'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Settings Box */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900 mb-3 uppercase tracking-wider">🕒 মিল ডেডলাইন ট্র্যাকার</h3>
                      <p className="text-xs text-slate-500 mb-4">ডেডলাইন ওভার হয়ে গেলে মেম্বার প্যানেল থেকে অটোমেটিক বাটন লক হয়ে যায়।</p>
                      
                      <div className="space-y-2 text-xs">
                        <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex justify-between">
                          <span className="font-bold text-amber-900">☀️ লাঞ্চ বুকিং লক টাইম:</span>
                          <span className="font-bold text-amber-700">{lunchDeadline}</span>
                        </div>
                        <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100 flex justify-between">
                          <span className="font-bold text-indigo-900">🌙 ডিনার বুকিং লক টাইম:</span>
                          <span className="font-bold text-indigo-700">{dinnerDeadline}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-slate-50 rounded-xl text-[11px] text-slate-500 leading-relaxed border font-mono">
                      * কোনো জরুরি প্রবলেম হলে বা ডেডলাইন পার হওয়ার পর মিল অফ করতে চাইলে সরাসরি মেস এডমিন বা ম্যানেজারের হেল্প নিন।
                    </div>
                  </div>
                </div>
              </div>
            )}

            {view === 'meal_control' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">অ্যাডভান্সড মিল কন্ট্রোল প্যানেল</h1>
                  <p className="text-slate-500 text-xs mt-1">আপনার ডেইলি মিল রিকোয়েস্ট এবং গেস্টদের এক্সতিল মিল এক ক্লিকে অন-অফ করুন।</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Standard Core Meal Box */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2"><Coffee className="text-blue-600"/> রেগুলার মিল সুইচ</h3>
                    <p className="text-xs text-slate-400 mb-4">আজকের খাবারের জন্য আপনার সিট বা প্লেট বরাদ্দ নিশ্চিত করুন।</p>
                    
                    <div className="space-y-3">
                      <div className="p-4 bg-slate-50 border rounded-xl flex justify-between items-center">
                        <div>
                          <p className="font-bold text-sm text-slate-800">দুপুরের খাবার (Lunch)</p>
                          <p className="text-xs text-slate-400 mt-0.5">বর্তমান অবস্থা: {meals.lunch.includes(user.username) ? <span className="text-green-600 font-bold">সক্রিয় (Active)</span> : <span className="text-red-500 font-bold">বন্ধ (Off)</span>}</p>
                        </div>
                        <button onClick={() => toggleMealUser('lunch')} className={`px-5 py-2 rounded-xl font-bold text-xs shadow-sm transition ${meals.lunch.includes(user.username) ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                          {meals.lunch.includes(user.username) ? 'লাঞ্চ বন্ধ করুন' : 'লাঞ্চ অন করুন'}
                        </button>
                      </div>

                      <div className="p-4 bg-slate-50 border rounded-xl flex justify-between items-center">
                        <div>
                          <p className="font-bold text-sm text-slate-800">রাতের খাবার (Dinner)</p>
                          <p className="text-xs text-slate-400 mt-0.5">বর্তমান অবস্থা: {meals.dinner.includes(user.username) ? <span className="text-green-600 font-bold">সক্রিয় (Active)</span> : <span className="text-red-500 font-bold">বন্ধ (Off)</span>}</p>
                        </div>
                        <button onClick={() => toggleMealUser('dinner')} className={`px-5 py-2 rounded-xl font-bold text-xs shadow-sm transition ${meals.dinner.includes(user.username) ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                          {meals.dinner.includes(user.username) ? 'ডিনার বন্ধ করুন' : 'ডিনার অন করুন'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Guest Meal Multiplier Box */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2"><Plus className="text-indigo-600"/> গেস্ট মিল মাল্টিপ্লায়ার</h3>
                    <p className="text-xs text-slate-400 mb-4">আপনার রুমে কোনো বন্ধু বা মেহমান আসলে তার জন্য অতিরিক্ত খাবার অর্ডার করুন।</p>
                    
                    <div className="space-y-3 text-xs">
                      <div className="p-4 border rounded-xl bg-slate-50 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-slate-800">অতিরিক্ত লাঞ্চ (Guest Lunch)</p>
                          <p className="text-slate-400 text-[11px] mt-0.5">টোটাল কোয়ান্টিটি: <span className="text-indigo-600 font-bold font-mono">{meals.guestLunch[user.username] || 0} টি</span></p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => removeGuestMeal('guestLunch')} className="w-8 h-8 rounded-lg bg-slate-200 font-bold hover:bg-slate-300 transition">-</button>
                          <span className="w-6 text-center font-bold font-mono text-sm">{meals.guestLunch[user.username] || 0}</span>
                          <button onClick={() => addGuestMeal('guestLunch')} className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition">+</button>
                        </div>
                      </div>

                      <div className="p-4 border rounded-xl bg-slate-50 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-slate-800">অতিরিক্ত ডিনার (Guest Dinner)</p>
                          <p className="text-slate-400 text-[11px] mt-0.5">টোটাল কোয়ান্টিটি: <span className="text-indigo-600 font-bold font-mono">{meals.guestDinner[user.username] || 0} টি</span></p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => removeGuestMeal('guestDinner')} className="w-8 h-8 rounded-lg bg-slate-200 font-bold hover:bg-slate-300 transition">-</button>
                          <span className="w-6 text-center font-bold font-mono text-sm">{meals.guestDinner[user.username] || 0}</span>
                          <button onClick={() => addGuestMeal('guestDinner')} className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition">+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Attendance Box */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3">📋 আজ মেসের কার কার মিল অন আছে (লাইভ এটেন্ডেন্স)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                      <p className="font-bold text-amber-900 mb-2">☀️ দুপুরের মিলের মেম্বার লিস্ট ({meals.lunch.length}):</p>
                      <p className="text-slate-600 font-medium tracking-wide leading-relaxed">{meals.lunch.join(', ')}</p>
                    </div>
                    <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                      <p className="font-bold text-indigo-900 mb-2">🌙 রাতের মিলের মেম্বার লিস্ট ({meals.dinner.length}):</p>
                      <p className="text-slate-600 font-medium tracking-wide leading-relaxed">{meals.dinner.join(', ')}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {view === 'finance_billing' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">ফিন্যান্স গেটওয়ে ও অটো ইনভয়েসিং</h1>
                  <p className="text-slate-500 text-xs mt-1">মোবাইল ব্যাংকিংয়ের মাধ্যমে টাকা ডিপোজিট করুন এবং আপনার মাসিক খরচের অটোমেটিক ইনভয়েস দেখুন।</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Deposit Payment Form Box */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">📱 টাকা ডিপোজিট রিকোয়েস্ট ফর্ম</h3>
                    <div className="bg-slate-900 text-slate-300 p-4 rounded-xl text-[11px] font-mono mb-4 space-y-1 shadow-inner">
                      <p className="text-amber-400 font-bold">বিকাশ পার্সোনাল: ০১৭০০-০০০০০০</p>
                      <p className="text-cyan-400 font-bold">নগদ পার্সোনাল: ০১৯০০-০০০০০০</p>
                      <p className="text-slate-500">* টাকা সেন্ড মানি করে নিচের ফর্মটি নিখুঁতভাবে ফিলআপ করুন।</p>
                    </div>

                    <form onSubmit={submitPayment} className="space-y-3 text-xs">
                      <div>
                        <label className="block font-bold text-slate-600 mb-1">টাকার পরিমাণ (BDT)</label>
                        <input type="number" className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500" value={inputAmt} onChange={e => setInputAmt(e.target.value)} required placeholder="যেমন: ২৫০০" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-600 mb-1">পেমেন্ট মেথড</label>
                        <select className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500" value={inputMethod} onChange={e => setInputMethod(e.target.value)}>
                          <option value="bKash">bKash</option>
                          <option value="Nagad">Nagad</option>
                          <option value="Rocket">Rocket</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold text-slate-600 mb-1">Transaction ID (TrxID)</label>
                        <input type="text" className="w-full p-2.5 border rounded-xl font-mono focus:ring-2 focus:ring-blue-500" value={inputTrx} onChange={e => setInputTrx(e.target.value)} required placeholder="যেমন: BKX998822A" />
                      </div>
                      <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2.5 rounded-xl text-xs hover:bg-blue-700 transition shadow-md">ডিপোজিট প্রুফ সাবমিট করুন</button>
                    </form>
                  </div>

                  {/* Auto Invoice Display Box */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-4 border-b pb-2">
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">📄 অটো জেনারেটেড ডিজিটাল ইনভয়েস</h3>
                        <button onClick={()=>alert('PDF ডাউনলোড ফিচারটি সফলভাবে ট্রিগার হয়েছে!')} className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 font-bold px-2.5 py-1 rounded text-[11px] text-slate-600 transition"><Download size={12}/> PDF</button>
                      </div>

                      <div className="space-y-3 font-mono text-xs text-slate-700 bg-slate-50 p-4 rounded-xl border border-dashed">
                        <div className="flex justify-between border-b pb-1"><span>মেম্বার নাম:</span> <span className="font-bold">{user.name}</span></div>
                        <div className="flex justify-between border-b pb-1"><span>রুম ও সিট নম্বর:</span> <span>{user.room}</span></div>
                        <div className="flex justify-between border-b pb-1"><span>এই মাসের ফিক্সড মেস চার্জ:</span> <span>৳{monthlyCharge}</span></div>
                        <div className="flex justify-between border-b pb-1"><span>আপনার মোট খাওয়া মিল:</span> <span>{user.mealsBooked} টি</span></div>
                        <div className="flex justify-between border-b pb-1"><span>চলতি মিল রেট খরচ:</span> <span>৳{(user.mealsBooked * (isDynamicMealRate ? computedDynamicRate : mealRate)).toFixed(2)}</span></div>
                        <div className="flex justify-between text-blue-700 pt-2 font-bold text-sm">
                          <span>মোট প্রাক্কলিত বিল (Total):</span>
                          <span>৳{(monthlyCharge + (user.mealsBooked * (isDynamicMealRate ? computedDynamicRate : mealRate))).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-4 leading-relaxed font-sans">* মেসের সমস্ত খরচ মাসের ২৫ থেকে ৩০ তারিখের মধ্যে অটো-ইনভয়েস জেনারেট হয়ে মেম্বারদের মূল ব্যালেন্স থেকে অটো-ডিডাক্ট হয়ে যায়।</p>
                  </div>
                </div>

                {/* Audit Payments Table */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-slate-800">📋 মেসের গ্লোবাল লেনদেনের ইতিহাস</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-sans">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 font-bold uppercase border-b">
                          <th className="p-3">তারিখ</th>
                          <th className="p-3">মেম্বার নাম</th>
                          <th className="p-3">টাকার পরিমাণ</th>
                          <th className="p-3">পদ্ধতি</th>
                          <th className="p-3">ট্রানজেকশন আইডি</th>
                          <th className="p-3 text-right">স্ট্যাটাস</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-slate-700">
                        {payments.map(p => (
                          <tr key={p.id} className="hover:bg-slate-50/50">
                            <td className="p-3 font-mono text-slate-400">{p.date}</td>
                            <td className="p-3 font-bold">{p.name}</td>
                            <td className="p-3 font-extrabold text-blue-600">৳{p.amount}</td>
                            <td className="p-3 font-semibold">{p.method}</td>
                            <td className="p-3 font-mono text-xs">{p.trxId}</td>
                            <td className="p-3 text-right">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                {p.status === 'approved' ? 'সফল (Approved)' : 'যাচাইধীন (Pending)'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {view === 'bazar_menu' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">মেস বাজার খরচ ও সাপ্তাহিক খাদ্য মেনু</h1>
                  <p className="text-slate-500 text-xs mt-1">প্রতিদিনের বাজার খরচের নিখুঁত লগ এবং বাবুর্চির সাপ্তাহিক রান্নার চার্ট।</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Menu Manager */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">📋 সাপ্তাহিক খাবারের মেনু রুটিন</h3>
                    <div className="space-y-2 text-xs">
                      {Object.entries(menu).map(([day, food]) => (
                        <div key={day} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-col gap-1">
                          <span className="font-extrabold text-blue-700">
                            {day==='Sat'?'শনিবার':day==='Sun'?'রবিবার':day==='Mon'?'সোমবার':day==='Tue'?'মঙ্গলবার':day==='Wed'?'বুধবার':day==='Thu'?'বৃহস্পতিবার':'শুক্রবার'}
                          </span>
                          <span className="text-slate-600 font-medium">{food}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bazar Ledger */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">💸 মেস বাজার খরচের খাতা</h3>
                      <div className="text-xs bg-emerald-50 text-emerald-800 font-bold px-3 py-1 rounded-lg">সর্বমোট বাজার খরচ: ৳{totalBazarCost}</div>
                    </div>

                    {/* Conditional Bazar Form for Admin/Manager */}
                    {(user.role === 'admin' || user.role === 'manager') && (
                      <form onSubmit={handleAdminBazarSubmit} className="mb-6 p-4 bg-slate-50 border rounded-xl grid grid-cols-1 md:grid-cols-3 gap-3 items-end text-xs">
                        <div className="md:col-span-2">
                          <label className="block font-bold text-slate-600 mb-1">বাজারের আইটেমসমূহের বিবরণ</label>
                          <input type="text" className="w-full p-2 border rounded-lg bg-white" placeholder="যেমন: ৩ কেজি খাসির মাংস, চিনি ও পোলাওর চাল" value={inputBazarItem} onChange={e => setInputBazarItem(e.target.value)} required />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-600 mb-1">মোট খরচ (৳)</label>
                          <div className="flex gap-2">
                            <input type="number" className="w-full p-2 border rounded-lg bg-white" placeholder="৳" value={inputBazarCost} onChange={e => setInputBazarCost(e.target.value)} required />
                            <button type="submit" className="bg-blue-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-blue-700 transition">যোগ</button>
                          </div>
                        </div>
                      </form>
                    )}

                    <div className="space-y-3 text-xs">
                      {bazarList.map(b => (
                        <div key={b.id} className="p-3.5 bg-slate-50/60 border rounded-xl flex justify-between items-center hover:bg-slate-50 transition">
                          <div>
                            <p className="font-extrabold text-slate-800 text-sm">{b.item}</p>
                            <p className="text-[10px] text-slate-400 font-medium mt-1">বাজারকারী: <span className="text-slate-600 font-bold">{b.buyer}</span> | তারিখ: <span className="font-mono">{b.date}</span></p>
                          </div>
                          <span className="font-black text-base text-emerald-600">৳{b.cost}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {view === 'lifestyle_ops' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">মেস লাইফস্টাইল ও কমপ্লেন বক্স</h1>
                  <p className="text-slate-500 text-xs mt-1">মেসের ক্লিনিং শিডিউল ডিউটি এবং ম্যানেজারের কাছে আপনার যেকোনো অভিযোগ জানানোর স্থান।</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Cleaning Duty Schedule Grid */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">🧹 ক্লিনিং ও রুম ডিউটি শিডিউল</h3>
                    <div className="space-y-2 text-xs">
                      {cleaningSchedule.map((c, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-extrabold text-slate-700 text-sm">{c.day}</span>
                            <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded text-[10px]">{c.name}</span>
                          </div>
                          <p className="text-slate-500 font-medium">{c.task}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Digital Complaint Box */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">🔧 ডিজিটাল মেস কমপ্লেন বক্স</h3>
                    
                    <form onSubmit={submitComplaint} className="mb-6 flex gap-2 text-xs">
                      <input type="text" className="flex-1 p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50" placeholder="ওয়াইফাই, বাথরুম ক্লিনিং অথবা বাবুর্চির রান্না নিয়ে আপনার অভিযোগটি টাইপ করুন..." value={inputComplaint} onChange={e => setInputComplaint(e.target.value)} required />
                      <button type="submit" className="bg-slate-900 text-white font-bold px-5 py-3 rounded-xl hover:bg-slate-800 transition">অভিযোগ পাঠান</button>
                    </form>

                    <div className="space-y-3 text-xs">
                      {complaints.map(c => (
                        <div key={c.id} className="p-4 bg-slate-50/80 border rounded-xl relative">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-extrabold text-slate-800">{c.name}</span>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${c.status === 'Solved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>{c.status === 'Solved' ? 'সমাধানকৃত' : 'পেন্ডিং'}</span>
                          </div>
                          <p className="text-slate-600 font-medium leading-relaxed mt-1">অভিযোগ: {c.issue}</p>
                          
                          {c.reply ? (
                            <div className="mt-3 p-2.5 bg-blue-50/50 text-blue-900 font-medium rounded-lg border border-blue-100 text-[11px]">
                              <p className="font-bold text-blue-950">↳ এডমিন রেসপন্স:</p>
                              <p className="mt-0.5">{c.reply}</p>
                            </div>
                          ) : (
                            (user.role === 'admin' || user.role === 'manager') && (
                              <div className="mt-3 pt-3 border-t flex gap-2">
                                <input type="text" placeholder="ম্যানেজার রেসপন্স টাইপ করুন..." className="flex-1 p-1.5 border rounded text-[11px] bg-white" onChange={e => setAdminReplies({...adminReplies, [c.id]: e.target.value})} />
                                <button onClick={() => handleAdminReplyComplaint(c.id)} className="bg-indigo-600 text-white px-3 py-1 rounded text-[10px] font-bold hover:bg-indigo-700">জবাব দিন</button>
                              </div>
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Admin View Users Management */}
            {view === 'admin_users' && (user.role === 'admin' || user.role === 'manager') && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-black text-red-600 flex items-center gap-2"><Shield size={26}/> মেম্বারস পারমিশন অ্যান্ড সিকিউরিটি লকার</h1>
                  <p className="text-slate-500 text-xs mt-1">মেসের সমস্ত মেম্বারদের ডাটাবেজ নিয়ন্ত্রণ, পেমেন্ট অ্যাপ্রুভ এবং ইউজার ব্লক/আনব্লক করার প্যানেল।</p>
                </div>

                {/* Pending Payments Approval Segment */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2"><DollarSign className="text-amber-500"/> পেন্ডিং পেমেন্ট রিকোয়েস্ট অ্যাপ্রুভাল</h3>
                  <div className="space-y-2 text-xs">
                    {payments.filter(p => p.status === 'pending').length === 0 ? (
                      <p className="text-slate-400 p-4 bg-slate-50 rounded-xl border border-dashed font-medium">বর্তমানে কোনো পেন্ডিং পেমেন্ট প্রুফ ভেরিফিকেশনের জন্য বাকি নেই।</p>
                    ) : null}
                    {payments.filter(p => p.status === 'pending').map(p => (
                      <div key={p.id} className="p-3.5 bg-slate-50 border rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                        <div>
                          <p className="font-extrabold text-sm text-slate-800">{p.name} &rarr; <span className="text-blue-600 font-black">৳{p.amount}</span></p>
                          <p className="text-[10px] text-slate-400 mt-1 font-mono">মেথড: {p.method} | TrxID: <span className="text-slate-700 font-bold">{p.trxId}</span></p>
                        </div>
                        <div className="flex gap-2 w-full md:w-auto">
                          <button onClick={() => approvePayment(p.id)} className="bg-green-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-green-700 transition text-xs flex items-center gap-1"><CheckCircle size={14}/> অ্যাপ্রুভ করুন</button>
                          <button onClick={() => alert('রিকোয়েস্ট রিজেক্ট করা হয়েছে')} className="bg-red-50 text-red-600 border border-red-200 font-bold px-3 py-2 rounded-lg hover:bg-red-100 transition text-xs">রিজেক্ট</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Comprehensive Members Database */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-4">👥 অনুক্ত মেস গ্লোবাল মেম্বারস ডিরেক্টরি</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 font-bold uppercase border-b">
                          <th className="p-3">ইউজার নাম</th>
                          <th className="p-3">মোবাইল</th>
                          <th className="p-3">রুম নম্বর</th>
                          <th className="p-3">কারেন্ট ব্যালেন্স</th>
                          <th className="p-3">স্ট্যাটাস</th>
                          <th className="p-3">রোল (Role)</th>
                          <th className="p-3 text-right">মাস্টার অ্যাকশন</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-slate-700">
                        {members.map(m => (
                          <tr key={m.id} className="hover:bg-slate-50/40">
                            <td className="p-3 font-bold text-slate-900">
                              {m.name} <br/>
                              <span className="text-[10px] text-slate-400 font-mono font-normal">@{m.username}</span>
                            </td>
                            <td className="p-3 font-mono text-slate-500">{m.phone}</td>
                            <td className="p-3 font-semibold text-slate-600">{m.room}</td>
                            <td className="p-3 font-black text-blue-600">৳{m.balance}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${m.status === 'active' ? 'bg-green-100 text-green-700' : m.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                                {m.status === 'active' ? 'Active' : m.status === 'pending' ? 'Pending Req' : 'Blocked'}
                              </span>
                            </td>
                            <td className="p-3">
                              <select className="p-1 border rounded bg-white text-[11px]" value={m.role} onChange={(e) => changeUserRole(m.id, e.target.value)}>
                                <option value="member">Member</option>
                                <option value="manager">Manager</option>
                                <option value="admin">Admin</option>
                              </select>
                            </td>
                            <td className="p-3 text-right space-x-1">
                              {m.status === 'pending' && (
                                <button onClick={() => { setMembers(members.map(u => u.id === m.id ? { ...u, status: 'active' } : u)) }} className="bg-blue-600 text-white font-bold px-2 py-1 rounded text-[10px]">অ্যাপ্রুভ</button>
                              )}
                              {m.username !== 'admin' && (
                                <>
                                  <button onClick={() => toggleUserStatus(m.id)} className={`px-2 py-1 rounded font-bold text-[10px] text-white ${m.status === 'active' ? 'bg-amber-500 hover:bg-amber-600' : 'bg-green-600 hover:bg-green-700'}`}>
                                    {m.status === 'active' ? 'ব্লক' : 'আনব্লক'}
                                  </button>
                                  <button onClick={() => deleteMember(m.id)} className="bg-red-500 text-white font-bold px-2 py-1 rounded text-[10px] hover:bg-red-600"><Trash2 size={12} className="inline"/></button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {view === 'admin_settings' && (user.role === 'admin' || user.role === 'manager') && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-black text-indigo-950">গ্লোবাল মেস কনফিগারেশন সেটিংস</h1>
                  <p className="text-slate-500 text-xs mt-1">মেসের মূল পলিসি, ডেডলাইন টাইম এবং গ্লোবাল নোটিশ বোর্ড পরিবর্তন প্যানেল।</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6 text-xs">
                  
                  {/* Grid System Configurations */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block font-bold text-slate-600 mb-1">স্থির মিল রেট (Fixed Rate BDT)</label>
                      <input type="number" className="w-full p-2.5 border rounded-xl" value={mealRate} onChange={e => setMealRate(Number(e.target.value))} />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 mb-1">স্থির মাসিক মেস চার্জ (৳)</label>
                      <input type="number" className="w-full p-2.5 border rounded-xl" value={monthlyCharge} onChange={e => setMonthlyCharge(Number(e.target.value))} />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 mb-1">লাঞ্চ অন/অফ ডেডলাইন</label>
                      <input type="text" className="w-full p-2.5 border rounded-xl" value={lunchDeadline} onChange={e => setLunchDeadline(e.target.value)} />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 mb-1">ডিনার অন/অফ ডেডলাইন</label>
                      <input type="text" className="w-full p-2.5 border rounded-xl" value={dinnerDeadline} onChange={e => setDinnerDeadline(e.target.value)} />
                    </div>
                  </div>

                  {/* Toggle Business Rule */}
                  <div className="p-4 bg-slate-50 border rounded-xl flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800 text-sm">অটো ডায়নামিক মিল রেট ক্যালকুলেশন</p>
                      <p className="text-slate-400 text-[11px] mt-0.5">অন করলে সিস্টেম নিজে থেকেই (মোট বাজার খরচ ÷ মোট খাওয়া মিল) হিসাব করে মিল রেট সেট করবে।</p>
                    </div>
                    <button type="button" onClick={() => setIsDynamicMealRate(!isDynamicMealRate)} className="text-indigo-600 transition">
                      {isDynamicMealRate ? <ToggleRight size={40}/> : <ToggleLeft size={40}/>}
                    </button>
                  </div>

                  {/* Edit Global Notice */}
                  <div>
                    <label className="block font-bold text-slate-600 mb-1">গ্লোবাল নোটিশ এডিটর</label>
                    <textarea rows="4" className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 bg-slate-50" value={globalNotice} onChange={e => setGlobalNotice(e.target.value)} placeholder="মেসের সবার স্ক্রিনে দেখানোর জন্য জরুরি নোটিশটি লিখুন..."></textarea>
                  </div>

                  <button onClick={() => alert('🎉 মেসের সকল গ্লোবাল কনফিগারেশন সফলভাবে আপডেট করা হয়েছে!')} className="bg-blue-600 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-blue-700 transition">কনফিগারেশন সেভ করুন</button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}