import React from "react";
import {
  Flex,
  Heading,
  Image,
  Stack,
  VStack,
  Text,
  Divider,
  Link,
} from "@chakra-ui/react";
import { NextPageWithLayout } from "next";
import Layout from "../components/Layout";
import { Prose } from "@nikolovlazar/chakra-ui-prose";
import { MDXRemote } from "next-mdx-remote";
import { Book, getAllBooks } from "../lib/books";
import { Bookshelf } from "../components/Bookshelf";
import { NextSeo } from "next-seo";

interface HomeProps {
  books: Book[];
}

const Home: NextPageWithLayout<HomeProps> = ({ books }) => {
  return (
    <>
      <NextSeo title="Movies | Brenda Yang" />
      <Stack spacing={5}>
        {books
          .slice()
          .sort((a, b) => b.rating - a.rating)
          .map((book, index) => (
            <Stack key={book.title} scrollMarginTop={20}>
              <Stack>
                {index > 0 && <Divider mb={3} width="100%" />}
                <Flex direction="row" align="flex-start" gap={6}>
                  <Image
                    border="1px solid"
                    borderColor="movie.border"
                    src={book.coverImage}
                    alt={book.title}
                    height={{ base: "100px", sm: "140px", md: "160px" }}
                  />

                  <VStack align="flex-start" flexGrow={1}>
                    <Link href={book.slug}>
                      <Heading size="md">{book.title}</Heading>
                    </Link>
                    <Text color="movie.author" size="md">
                      {book.author}
                    </Text>
                    <Text color="movie.meta">
                      {book.mediaType === "movie"
                        ? `Watched: ${book.date} • Rating: ${book.rating}/10`
                        : `Read: ${book.date} • Rating: ${book.rating}/10`}
                    </Text>
                    <Prose>
                      <MDXRemote
                        compiledSource={book.summary}
                        scope={{}}
                        frontmatter={{}}
                      />
                    </Prose>
                  </VStack>
                </Flex>
              </Stack>
            </Stack>
          ))}
      </Stack>
    </>
  );
};

Home.getLayout = (page: React.ReactElement) => (
  <Layout>
    <Flex direction="column" gap={8}>
      <Bookshelf books={page.props.books} />
      <Divider />
      {page}
    </Flex>
  </Layout>
);

export default Home;

export async function getStaticProps() {
  const books = getAllBooks();
  return {
    props: { books },
  };
}
