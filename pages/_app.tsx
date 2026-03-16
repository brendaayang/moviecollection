import type { AppProps } from "next/app";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { Prose, withProse } from "@nikolovlazar/chakra-ui-prose";
import Layout from "../components/Layout";
import { ReactElement } from "react";
import { DefaultSeo } from "next-seo";
import posthog from "posthog-js";
import React from "react";
import { useRouter } from "next/router";
import { Lora, Roboto_Mono } from "@next/font/google";

const lora = Lora({ subsets: ["latin"], display: "swap" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], display: "swap" });

const theme = extendTheme(
  {
    config: {
      initialColorMode: "dark",
      useSystemColorMode: false,
    },
    fonts: {
      heading: lora.style.fontFamily,
      body: lora.style.fontFamily,
      mono: robotoMono.style.fontFamily,
    },
    semanticTokens: {
      colors: {
        "movie.author": { default: "gray.600", _dark: "gray.400" },
        "movie.meta": { default: "gray.600", _dark: "gray.400" },
        "movie.border": { default: "gray.200", _dark: "gray.600" },
      },
    },
    styles: {
      global: (props: { colorMode?: "light" | "dark" }) => ({
        body: {
          bg: props.colorMode === "dark" ? "gray.800" : "white",
          color: props.colorMode === "dark" ? "whiteAlpha.900" : "gray.800",
        },
      }),
    },
  },
  withProse({
    baseStyle: (props) => ({
      "h1, h2, h3, h4, h5, h6": {
        mt: 4,
        mb: 4,
      },
      p: {
        my: 3,
      },
      a: {
        color: props.colorMode === "dark" ? "orange.300" : "blue.500",
        _focus: {
          boxShadow: "none !important",
        },
      },
    }),
  })
);

const getDefaultLayout = (page: ReactElement) => (
  <Layout>
    <Prose>{page}</Prose>
  </Layout>
);

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const getLayout = Component.getLayout || getDefaultLayout;

  React.useEffect(() => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_API_KEY || "", {
      api_host: "https://app.posthog.com",
    });

    const handleRouteChange = () => posthog.capture("$pageview");
    router.events.on("routeChangeComplete", handleRouteChange);

    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, []);

  return (
    <div className={`${lora.className} ${robotoMono.className}`}>
    <ChakraProvider theme={theme}>
      <DefaultSeo
        title="Movies | Brenda Yang"
        description="Movies and recommendations"
        openGraph={{
          title: "Movies | Brenda Yang",
          description: "Movies and recommendations",
          images: [
            {
              url: "https://adammaj.com/og-image-dark.jpg",
              type: "image/jpeg",
            },
          ],
          siteName: "Brenda Yang",
        }}
      />
      {getLayout(<Component {...pageProps} />)}
    </ChakraProvider>
    </div>
  );
}
