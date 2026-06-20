import { Box, Heading, Text, TextField, Button, Card, Callout, Flex, IconButton } from "@radix-ui/themes";
import { useState, useEffect } from "react";
import { apiClient } from "../../../shared/services/api-client";
import { motion } from "framer-motion";
import { Link2, Copy, ExternalLink, Scissors, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const UrlShort = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);
  const [urlHistory, setUrlHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const shortenUrl = async () => {
    if (!originalUrl.trim()) {
      setMessage('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setMessage('');
    try {
      const response = await apiClient.post("/short-url", { bigurl: originalUrl });
      if (response && response.data.shorturl) {
        setShortUrl(response.data.shorturl);
        setMessage('URL shortened successfully!');
        // Add to history
        const newEntry = {
          original: originalUrl,
          shortened: response.data.shorturl,
          timestamp: new Date().toLocaleString()
        };
        setUrlHistory(prev => [newEntry, ...prev.slice(0, 4)]); // Keep last 5 entries
      } else {
        setMessage('Failed to shorten URL. Please try again.');
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to shorten URL. Please try again.');
      console.error('URL Shortening Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      setMessage('URL copied to clipboard!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  const openUrl = (url) => {
    window.open(url, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Box className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        {/* Header */}
        <Flex justify="between" align="center" mb="6" className="bg-white rounded-lg shadow-sm p-4">
          <Flex align="center" gap="3">
            <Scissors size={24} className="text-blue-600" />
            <Heading size="5">URL Shortener</Heading>
          </Flex>
          <Flex align="center" gap="3">
            {user && (
              <>
                <Flex align="center" gap="2">
                  <User size={16} className="text-gray-600" />
                  <Text size="2" color="gray">Welcome, {user.name}</Text>
                </Flex>
                <IconButton
                  variant="soft"
                  color="red"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <LogOut size={16} />
                </IconButton>
              </>
            )}
          </Flex>
        </Flex>

        <Box className="max-w-4xl mx-auto">
          {/* Main Card */}
          <Card size="4" className="shadow-xl mb-6">
            <Box p="6">
              <Flex direction="column" align="center" mb="6">
                <Box className="p-4 bg-blue-100 rounded-full mb-4">
                  <Link2 size={40} className="text-blue-600" />
                </Box>
                <Heading size="6" align="center" className="text-gray-800">
                  Shorten Your URLs
                </Heading>
                <Text align="center" color="gray" mt="2">
                  Transform long URLs into short, shareable links
                </Text>
              </Flex>

              {message && (
                <Callout.Root 
                  color={message.includes('successfully') || message.includes('copied') ? 'green' : 'red'} 
                  mb="4"
                >
                  <Callout.Text>{message}</Callout.Text>
                </Callout.Root>
              )}

              <Flex direction="column" gap="4">
                <Box>
                  <Text as="label" size="2" weight="medium" className="text-gray-700">
                    Enter your long URL
                  </Text>
                  <TextField.Root
                    value={originalUrl}
                    onChange={(e) => setOriginalUrl(e.target.value)}
                    type="url"
                    placeholder="https://example.com/very-long-url-that-needs-shortening"
                    size="3"
                    mt="1"
                  >
                    <TextField.Slot>
                      <Link2 size={16} className="text-gray-400" />
                    </TextField.Slot>
                  </TextField.Root>
                </Box>

                <Button
                  onClick={shortenUrl}
                  size="3"
                  disabled={loading || !originalUrl.trim()}
                  className="w-full"
                >
                  {loading ? 'Shortening...' : 'Shorten URL'}
                </Button>

                {shortUrl && (
                  <Box className="bg-gray-50 rounded-lg p-4 border">
                    <Text size="2" weight="medium" className="text-gray-700" mb="2">
                      Your shortened URL:
                    </Text>
                    <Flex align="center" gap="2" className="bg-white rounded p-3 border">
                      <Text className="flex-1 font-mono text-blue-600 break-all">
                        {shortUrl}
                      </Text>
                      <Flex gap="1">
                        <IconButton
                          variant="soft"
                          onClick={() => copyToClipboard(shortUrl)}
                          title="Copy to clipboard"
                        >
                          <Copy size={16} />
                        </IconButton>
                        <IconButton
                          variant="soft"
                          onClick={() => openUrl(shortUrl)}
                          title="Open URL"
                        >
                          <ExternalLink size={16} />
                        </IconButton>
                      </Flex>
                    </Flex>
                  </Box>
                )}
              </Flex>
            </Box>
          </Card>

          {/* URL History */}
          {urlHistory.length > 0 && (
            <Card size="3" className="shadow-lg">
              <Box p="4">
                <Heading size="4" mb="4">Recent URLs</Heading>
                <Flex direction="column" gap="3">
                  {urlHistory.map((entry, index) => (
                    <Box key={index} className="bg-gray-50 rounded-lg p-3">
                      <Flex direction="column" gap="2">
                        <Box>
                          <Text size="1" color="gray" weight="medium">Original:</Text>
                          <Text size="2" className="break-all">{entry.original}</Text>
                        </Box>
                        <Box>
                          <Text size="1" color="gray" weight="medium">Shortened:</Text>
                          <Flex align="center" gap="2">
                            <Text size="2" className="flex-1 font-mono text-blue-600 break-all">
                              {entry.shortened}
                            </Text>
                            <Flex gap="1">
                              <IconButton
                                size="1"
                                variant="soft"
                                onClick={() => copyToClipboard(entry.shortened)}
                              >
                                <Copy size={12} />
                              </IconButton>
                              <IconButton
                                size="1"
                                variant="soft"
                                onClick={() => openUrl(entry.shortened)}
                              >
                                <ExternalLink size={12} />
                              </IconButton>
                            </Flex>
                          </Flex>
                        </Box>
                        <Text size="1" color="gray">{entry.timestamp}</Text>
                      </Flex>
                    </Box>
                  ))}
                </Flex>
              </Box>
            </Card>
          )}
        </Box>
      </Box>
    </motion.div>
  );
};
