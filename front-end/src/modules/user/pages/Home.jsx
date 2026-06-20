import { Box, Button, Flex, Heading, Text } from "@radix-ui/themes";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Scissors, Link2 } from "lucide-react";
import { useEffect, useState } from "react";

export const Home = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Box className="min-h-screen bg-white">

        {/* Header */}
        <Box className="border-b">
          <Box className="max-w-7xl mx-auto px-6 py-4">
            <Flex justify="between" align="center">
              <Flex align="center" gap="3">
                <Scissors size={28} />
                <Heading size="6">URL Shortener</Heading>
              </Flex>

              {!isLoggedIn && (
                <Flex gap="3">
                  <Button
                    variant="soft"
                    onClick={() => navigate("/login")}
                  >
                    Sign In
                  </Button>

                  <Button
                    onClick={() => navigate("/register")}
                  >
                    Get Started
                  </Button>
                </Flex>
              )}
            </Flex>
          </Box>
        </Box>

        {/* Hero Section */}
        <Box className="min-h-[85vh] flex flex-col items-center justify-center text-center px-6">

          <Heading size="9" mb="5">
            URL Shortener
          </Heading>

          <Text size="5" color="gray" mb="7">
            Shorten long URLs instantly and share them anywhere.
          </Text>

          {isLoggedIn ? (
            <Button
              size="4"
              onClick={() => navigate("/url-shortener")}
            >
              Open Dashboard
            </Button>
          ) : (
            <Flex gap="4" justify="center">
              <Button
                size="4"
                onClick={() => navigate("/register")}
              >
                <Link2 size={18} />
                Get Started
              </Button>

              <Button
                variant="outline"
                size="4"
                onClick={() => navigate("/login")}
              >
                Sign In
              </Button>
            </Flex>
          )}

        </Box>

      </Box>
    </motion.div>
  );
};