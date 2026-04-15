import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-center mt-16">案例未找到</h1>
      <p className="text-muted-foreground text-center mt-2">
        <Link href="/cases" className="hover:text-foreground transition-colors">
          返回案例列表查看更多案例
        </Link>
      </p>
    </div>
  );
}
