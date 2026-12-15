import { getDictionary, TLocale } from "@/app/[lang]/dictionaries";
import { HomePage } from "@/features/marketing/components/HomePage/HomePage.component";

interface IHome {
  params: Promise<{ lang: TLocale }>;
}

export default async function Home({ params }: IHome) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return <HomePage dict={dict} />;
}
