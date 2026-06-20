import { Box, Button, Flex, Heading, Text, TextField, Card, Callout } from "@radix-ui/themes";
import { useRegister } from "../hooks/register-hook";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Lock, UserPlus } from "lucide-react";

const Register = () => {
  const { doSubmit, register, handleSubmit, errors, loading, message, reset } = useRegister();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Box className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <Card size="4" className="w-full max-w-md shadow-xl">
          <Box p="6">
            <Flex direction="column" align="center" mb="6">
              <Box className="p-3 bg-blue-100 rounded-full mb-4">
                <UserPlus size={32} className="text-blue-600" />
              </Box>
              <Heading size="6" align="center" className="text-gray-800">
                Create Account
              </Heading>
              <Text align="center" color="gray" mt="2">
                Join us to start shortening URLs
              </Text>
            </Flex>

            {message && (
              <Callout.Root 
                color={message.includes('successful') ? 'green' : 'red'} 
                mb="4"
              >
                <Callout.Text>{message}</Callout.Text>
              </Callout.Root>
            )}

            <form onSubmit={handleSubmit(doSubmit)}>
              <Flex direction="column" gap="4">
                <Box>
                  <Text as="label" size="2" weight="medium" className="text-gray-700">
                    Full Name
                  </Text>
                  <TextField.Root
                    {...register("name")}
                    type="text"
                    placeholder="Enter your full name"
                    size="3"
                    mt="1"
                  >
                    <TextField.Slot>
                      <User size={16} className="text-gray-400" />
                    </TextField.Slot>
                  </TextField.Root>
                  {errors.name && (
                    <Text color="red" size="2" mt="1">
                      {errors.name.message}
                    </Text>
                  )}
                </Box>

                <Box>
                  <Text as="label" size="2" weight="medium" className="text-gray-700">
                    Email Address
                  </Text>
                  <TextField.Root
                    {...register("email")}
                    type="email"
                    placeholder="Enter your email"
                    size="3"
                    mt="1"
                  >
                    <TextField.Slot>
                      <Mail size={16} className="text-gray-400" />
                    </TextField.Slot>
                  </TextField.Root>
                  {errors.email && (
                    <Text color="red" size="2" mt="1">
                      {errors.email.message}
                    </Text>
                  )}
                </Box>

                <Box>
                  <Text as="label" size="2" weight="medium" className="text-gray-700">
                    Password
                  </Text>
                  <TextField.Root
                    {...register("password")}
                    type="password"
                    placeholder="Create a password"
                    size="3"
                    mt="1"
                  >
                    <TextField.Slot>
                      <Lock size={16} className="text-gray-400" />
                    </TextField.Slot>
                  </TextField.Root>
                  {errors.password && (
                    <Text color="red" size="2" mt="1">
                      {errors.password.message}
                    </Text>
                  )}
                </Box>

                <Flex gap="3" mt="4">
                  <Button
                    type="submit"
                    size="3"
                    className="flex-1"
                    disabled={loading}
                    variant="solid"
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                  <Button
                    variant="soft"
                    type="button"
                    size="3"
                    onClick={() => reset()}
                    disabled={loading}
                  >
                    Reset
                  </Button>
                </Flex>
              </Flex>
            </form>

            <Box mt="6" className="text-center">
              <Text size="2" color="gray">
                Already have an account?{' '}
                <Link to="/login" className="text-blue-600 hover:text-blue-800 font-medium">
                  Sign in here
                </Link>
              </Text>
            </Box>
          </Box>
        </Card>
      </Box>
    </motion.div>
  );
};
export default Register;
