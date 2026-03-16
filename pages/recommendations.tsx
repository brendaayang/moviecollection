import { NextPageWithLayout } from "next";
import Layout from "../components/Layout";
import { NextSeo } from "next-seo";
import {
  Heading,
  Input,
  Button,
  Stack,
  Box,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const Recommendations: NextPageWithLayout = () => {
  const [title, setTitle] = useState("");
  const inputBg = useColorModeValue("white", "gray.700");
  const inputBorder = useColorModeValue("gray.200", "gray.600");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      // Ready for backend: you could send title to an API here
      console.log("Recommendation:", title.trim());
      setTitle("");
    }
  };

  return (
    <>
      <NextSeo title="Recommendations | Brenda Yang" />
      <Stack spacing={6} as="form" onSubmit={handleSubmit}>
        <Heading size="lg">Recommend me a movie!</Heading>
        <Box>
          <Input
            placeholder="Movie title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            size="md"
            bg={inputBg}
            borderColor={inputBorder}
            border="1px solid"
            _placeholder={{ color: "gray.500" }}
            _focus={{ borderColor: "orange.500", boxShadow: "0 0 0 1px var(--chakra-colors-orange-500)" }}
          />
        </Box>
        <Button
          type="submit"
          colorScheme="orange"
          size="md"
          width="fit-content"
        >
          Submit
        </Button>
      </Stack>
    </>
  );
};

Recommendations.getLayout = (page) => <Layout>{page}</Layout>;

export default Recommendations;
