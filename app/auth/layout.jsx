export const metadata = {
  title: 'Auth | StackStories',
  description: 'Login or signup to your StackStories account',
};

export default function AuthLayout({ children }) {
  return (
    <div className="bg-[#020213] text-white flex items-center justify-center">
      {children}
    </div>
  );
}