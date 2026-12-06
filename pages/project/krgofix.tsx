import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";

const KrgofixRedirect = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace("/project/kfx");
  }, [router]);

  return (
    <Head>
      <title>KFX</title>
      <link rel="canonical" href="https://znidar.dev/project/kfx" />
      <meta httpEquiv="refresh" content="0; url=/project/kfx" />
    </Head>
  );
};

export default KrgofixRedirect;
