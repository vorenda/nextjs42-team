import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Apply for a Title Loan | Direct Title Loans',
  description: 'Apply for a title loan online. Quick approval, same-day funding. Keep driving your car.',
};

export default function ApplyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
