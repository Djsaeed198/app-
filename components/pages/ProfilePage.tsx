import React from 'react';

const ProfilePage = () => {
  // Mock data
  const user = {
    fullName: 'دیاکو',
    email: 'mirzaei_austria@yahoo.de',
    joinDate: '2023-01-15',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">پروفایل کاربری</h1>
        <p className="text-gray-600">اطلاعات حساب کاربری خود را مشاهده و ویرایش کنید.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-4">
                <span className="text-5xl font-bold text-white">D</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{user.fullName}</h2>
            <p className="text-gray-500">عضو از {new Date(user.joinDate).toLocaleDateString('fa-IR')}</p>
        </div>

        <div className="md:col-span-2 glass-card p-8 shadow-xl border-none">
          <form className="space-y-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">نام کامل</label>
              <input type="text" id="fullName" defaultValue={user.fullName} className="w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">ایمیل</label>
              <input type="email" id="email" defaultValue={user.email} disabled className="w-full bg-gray-200 border-transparent rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed" />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">تغییر رمز عبور</label>
              <input type="password" id="password" placeholder="رمز عبور جدید" className="w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="pt-4 flex justify-end">
                <button type="submit" className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-shadow glow-effect">
                    ذخیره تغییرات
                </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
