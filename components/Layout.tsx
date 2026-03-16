import {
  Container,
  Link,
  Flex,
  Box,
  Divider,
  IconButton,
  useColorMode,
  useColorModeValue,
  Image,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  Button,
  useDisclosure,
} from "@chakra-ui/react";
import { PropsWithChildren, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/router";
import { FaSun, FaMoon } from "react-icons/fa";

function Layout({ children }: PropsWithChildren) {
  const router = useRouter();
  const { pathname } = router;
  const { toggleColorMode } = useColorMode();
  const isDark = useColorModeValue(false, true);
  const dividerColor = useColorModeValue("gray.200", "gray.600");
  const [lampOn, setLampOn] = useState(false);
  const [drink, setDrink] = useState<"tea" | "coffee" | null>(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const isHome = pathname === "/";
  const isRecommendations = pathname === "/recommendations";

  return (
    <>
      <Box px={{ base: 4, md: 8 }} pt={{ base: 2, md: 4 }} pb={2}>
        <Flex justify="space-between" align="center">
          <Link
            as={NextLink}
            href="/"
            fontFamily="mono"
            fontWeight="semibold"
            fontSize="sm"
            letterSpacing="wider"
            color={isHome ? "orange.500" : "gray.500"}
            _hover={{ color: "orange.500" }}
            _active={{ color: "orange.600" }}
            _focus={{ color: "orange.500", boxShadow: "none" }}
          >
            HOME
          </Link>
          <Flex align="center" gap={4}>
            <Link
              href="https://boxd.it/jIV9T"
              isExternal
              display="flex"
              alignItems="center"
              aria-label="Letterboxd profile"
              _hover={{ opacity: 0.8 }}
            >
              <Image
                src="https://letterboxd.com/favicon.ico"
                alt="Letterboxd"
                boxSize="20px"
                objectFit="contain"
              />
            </Link>
            <Link
              as={NextLink}
              href="/recommendations"
              fontFamily="mono"
              fontWeight="semibold"
              fontSize="sm"
              letterSpacing="wider"
              color={isRecommendations ? "orange.500" : "gray.500"}
              _hover={{ color: "orange.500" }}
              _active={{ color: "orange.600" }}
              _focus={{ color: "orange.500", boxShadow: "none" }}
            >
              RECOMMENDATIONS
            </Link>
            <IconButton
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              icon={isDark ? <FaSun /> : <FaMoon />}
              onClick={toggleColorMode}
              variant="ghost"
              size="sm"
              color="gray.500"
              _hover={{ color: "orange.500" }}
              _active={{ color: "orange.600" }}
              _focus={{ boxShadow: "none" }}
            />
          </Flex>
        </Flex>
        <Divider borderColor={dividerColor} mt={4} />
      </Box>
      <Container
        position="relative"
        mt={{ base: 8 }}
        pb={8}
        width={{ md: "container.md" }}
      >
        {children}
      </Container>

      {/* Lamp overlay: radial glow when lamp is on */}
      {lampOn && (
        <Box
          position="fixed"
          left={0}
          bottom={0}
          width="min(100vw, 500px)"
          height="min(100vh, 400px)"
          pointerEvents="none"
          zIndex={5}
          background={
            isDark
              ? "radial-gradient(ellipse 80% 70% at 0% 100%, rgba(255, 240, 200, 0.35) 0%, transparent 70%)"
              : "radial-gradient(ellipse 80% 70% at 0% 100%, rgba(255, 250, 220, 0.5) 0%, transparent 70%)"
          }
        />
      )}

      {/* Rabbit lamp - bottom left, click to toggle */}
      <Box
        as="button"
        type="button"
        position="fixed"
        left={{ base: 3, md: 6 }}
        bottom={{ base: 3, md: 6 }}
        zIndex={10}
        onClick={() => setLampOn((on) => !on)}
        aria-label={lampOn ? "Turn lamp off" : "Turn lamp on"}
        p={0}
        bg="transparent"
        border="none"
        cursor="pointer"
        _focus={{ outline: "none" }}
        sx={{
          filter: lampOn
            ? "drop-shadow(0 0 30px rgba(255, 230, 180, 0.9)) drop-shadow(0 0 60px rgba(255, 220, 150, 0.5))"
            : "none",
          transition: "filter 0.3s ease",
        }}
      >
        <Image
          src="/rabbit-lamp.png"
          alt="Lamp"
          height={{ base: "80px", md: "100px" }}
          width="auto"
          objectFit="contain"
          pointerEvents="none"
          border="none"
          outline="none"
          display="block"
        />
      </Box>

      {/* Cup (when chosen) + Teapot - bottom right; click teapot for Coffee/Tea, cup shows next to it */}
      <Flex
        position="fixed"
        right={{ base: 3, md: 6 }}
        bottom={{ base: 3, md: 6 }}
        zIndex={10}
        align="flex-end"
        gap={2}
      >
        {drink === "coffee" && (
          <Image
            src="/coffee-cup.png"
            alt="Coffee"
            height={{ base: "80px", md: "100px" }}
            width="auto"
            objectFit="contain"
            pointerEvents="none"
            border="none"
            outline="none"
            display="block"
          />
        )}
        {drink === "tea" && (
          <Image
            src="/tea-cup.png"
            alt="Tea"
            height={{ base: "80px", md: "100px" }}
            width="auto"
            objectFit="contain"
            pointerEvents="none"
            border="none"
            outline="none"
            display="block"
          />
        )}
        <Popover placement="top-start" isOpen={isOpen} onOpen={onOpen} onClose={onClose}>
          <PopoverTrigger>
            <Box
              as="button"
              type="button"
              p={0}
              bg="transparent"
              border="none"
              cursor="pointer"
              _focus={{ outline: "none" }}
              aria-label="Choose drink"
            >
              <Image
                src="/teapot.png"
                alt="Teapot"
                height={{ base: "80px", md: "100px" }}
                width="auto"
                objectFit="contain"
                _hover={{ opacity: 0.9 }}
                border="none"
                outline="none"
                display="block"
              />
            </Box>
          </PopoverTrigger>
          <PopoverContent width="auto" _focus={{ outline: "none" }}>
            <PopoverBody py={2}>
              <Flex direction="column" gap={2}>
                <Button
                  size="sm"
                  colorScheme="orange"
                  variant="outline"
                  onClick={() => {
                    setDrink("coffee");
                    onClose();
                  }}
                >
                  Coffee
                </Button>
                <Button
                  size="sm"
                  colorScheme="orange"
                  variant="outline"
                  onClick={() => {
                    setDrink("tea");
                    onClose();
                  }}
                >
                  Tea
                </Button>
              </Flex>
            </PopoverBody>
          </PopoverContent>
        </Popover>
      </Flex>
    </>
  );
}

export default Layout;
