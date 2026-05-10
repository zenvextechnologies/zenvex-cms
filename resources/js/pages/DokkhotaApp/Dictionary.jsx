import React, { useState, useEffect } from 'react';
import { Box, Heading, Text, Input, Button, Flex, Grid, IconButton, Spinner, Center } from '@chakra-ui/react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const Dictionary = () => {
    const isDesktop = useIsDesktop(768);
    const [terms, setTerms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/dictionary')
            .then(res => {
                setTerms(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load dictionary", err);
                // Fallback dummy data
                setTerms([
                    { id: 1, term: 'Stakeholder', bengali: 'অংশীজন', definition: 'যে কোনো ব্যক্তি, গোষ্ঠী বা প্রতিষ্ঠান যাদের কোনো প্রজেক্ট বা ব্যবসার ফলাফলের উপর স্বার্থ বা প্রভাব রয়েছে।', category: 'ব্যবসায়িক' },
                    { id: 2, term: 'Algorithm', bengali: 'অ্যালগরিদম', definition: 'কোনো সমস্যা সমাধানের জন্য ধাপে ধাপে নির্দেশাবলীর একটি সেট, যা সাধারণত কম্পিউটার প্রোগ্রামিংয়ে ব্যবহৃত হয়।', category: 'প্রযুক্তি' },
                ]);
                setLoading(false);
            });
    }, []);

    return (
        <Layout>
            <Box pb={8} spaceY={12} sx={{ '& > * + *': { marginTop: '3rem' } }}>
                {/* Hero/Search Section */}
                <Box position="relative">
                    <Box position="absolute" inset="-4" bg="brand.primary-fixed" opacity={0.2} filter="blur(3xl)" borderRadius="4rem" zIndex={0} />
                    <Box position="relative" zIndex={10} bg="brand.surface-container-highest" borderRadius="xl" p={{ base: 8, md: 12 }} display="flex" flexDir="column" gap={6} boxShadow="2xl" overflow="hidden">
                        <Box position="absolute" right="-10" bottom="-10" w="48" h="48" bg="brand.primary" borderRadius="full" filter="blur(2xl)" opacity={0.4} />
                        <Heading as="h2" fontFamily="heading" fontSize={{ base: "4xl", md: "5xl" }} fontWeight="bold" color="brand.on-surface" zIndex={10} position="relative">
                            শব্দের অর্থ খুঁজুন<br/><Box as="span" color="brand.primary">দ্রুত ও সহজে</Box>
                        </Heading>
                        <Flex position="relative" zIndex={10} w="full" maxW="2xl" role="group">
                            <Box as="span" className="material-symbols-outlined" position="absolute" left="6" top="50%" transform="translateY(-50%)" color="brand.on-surface-variant" zIndex={20}>search</Box>
                            <Input 
                                w="full" pl={16} pr={{ base: 24, md: 32 }} py={8} borderRadius="full" bg="brand.surface-container-lowest" border="none" 
                                _focus={{ ring: 2, ringColor: 'brand.primary', outline: 'none' }} boxShadow="lg" fontSize="lg" color="brand.on-surface" fontWeight="semibold" 
                                _placeholder={{ color: 'rgba(89,92,93,0.5)' }} placeholder="টার্ম খুঁজুন..." transition="all 0.2s"
                            />
                            <Button 
                                position="absolute" right="2" top="50%" transform="translateY(-50%)" bg="brand.primary" color="brand.on-primary-fixed" 
                                px={{ base: 6, md: 10 }} py={6} borderRadius="full" fontWeight="bold" _hover={{ transform: 'translateY(-50%) scale(1.05)' }} transition="transform 0.2s" 
                                boxShadow="4px 4px 0px 0px rgba(0,0,0,1)" border="2px solid black"
                            >
                                খুঁজুন
                            </Button>
                        </Flex>
                    </Box>
                </Box>

                {/* Featured Categories */}
                <Box spaceY={4} sx={{ '& > * + *': { marginTop: '1rem' } }}>
                    <Heading as="h3" fontFamily="heading" fontSize="xl" fontWeight="bold" color="brand.on-surface">ক্যাটাগরি</Heading>
                    <Flex wrap="wrap" gap={3}>
                        <Button bg="brand.secondary-container" color="brand.on-secondary-container" borderRadius="full" px={6} py={6} fontWeight="bold" fontSize="sm" _hover={{ transform: 'scale(1.05)' }} transition="transform 0.2s">সবগুলো</Button>
                        <Button bg="brand.surface-container-low" color="brand.on-surface" borderRadius="full" px={6} py={6} fontWeight="bold" fontSize="sm" border="1px solid" borderColor="rgba(171,173,174,0.15)" _hover={{ bg: 'brand.surface-container-highest' }} transition="colors 0.2s">ব্যবসায়িক</Button>
                        <Button bg="brand.surface-container-low" color="brand.on-surface" borderRadius="full" px={6} py={6} fontWeight="bold" fontSize="sm" border="1px solid" borderColor="rgba(171,173,174,0.15)" _hover={{ bg: 'brand.surface-container-highest' }} transition="colors 0.2s">প্রযুক্তি</Button>
                        <Button bg="brand.surface-container-low" color="brand.on-surface" borderRadius="full" px={6} py={6} fontWeight="bold" fontSize="sm" border="1px solid" borderColor="rgba(171,173,174,0.15)" _hover={{ bg: 'brand.surface-container-highest' }} transition="colors 0.2s">ফ্রিল্যান্সিং</Button>
                        <Button bg="brand.surface-container-low" color="brand.on-surface" borderRadius="full" px={6} py={6} fontWeight="bold" fontSize="sm" border="1px solid" borderColor="rgba(171,173,174,0.15)" _hover={{ bg: 'brand.surface-container-highest' }} transition="colors 0.2s">ডিজাইন</Button>
                    </Flex>
                </Box>

                {/* Dictionary List */}
                <Grid templateColumns={isDesktop ? 'repeat(2, 1fr)' : 'repeat(1, 1fr)'} gap={6}>
                    {loading ? (
                        <Text color="brand.on-surface-variant">লোড হচ্ছে...</Text>
                    ) : terms.map((item, idx) => (
                        <Box key={item.id} as="article" bg="brand.surface-container-lowest" borderRadius="lg" p={6} position="relative" overflow="hidden" role="group" _hover={{ transform: 'translateY(-4px)' }} transition="transform 0.3s" boxShadow="sm" border="1px solid" borderColor="rgba(171,173,174,0.15)">
                            <Box position="absolute" top="0" right="0" w="16" h="16" bg={idx % 2 === 0 ? "brand.secondary-container" : "brand.primary-container"} borderBottomLeftRadius="full" mt="-8" mr="-8" _groupHover={{ transform: 'scale(1.5)' }} transition="transform 0.5s" zIndex={0} opacity={idx % 2 === 0 ? 1 : 0.5} />
                            <Flex position="relative" zIndex={10} flexDir="column" h="full" gap={4}>
                                <Flex justify="space-between" align="flex-start">
                                    <Box>
                                        <Heading as="h3" fontFamily="heading" fontSize="2xl" fontWeight="bold" color="brand.on-surface" mb={1}>{item.term}</Heading>
                                        <Text color="brand.primary" fontWeight="bold" fontSize="lg">{item.bengali}</Text>
                                    </Box>
                                    <IconButton variant="unstyled" color="brand.on-surface-variant" _hover={{ color: 'brand.primary' }} transition="colors" icon={<Box as="span" className="material-symbols-outlined">bookmark_add</Box>} aria-label="Bookmark" />
                                </Flex>
                                <Text color="brand.on-surface-variant" fontSize="base" lineHeight="relaxed" mt="auto">
                                    {item.definition}
                                </Text>
                                <Flex align="center" gap={2} mt={4} pt={4} borderTop="1px solid" borderColor="brand.surface-container-high">
                                    <Box px={3} py={1} bg="brand.surface-container-low" borderRadius="full" fontSize="xs" fontWeight="bold" color="brand.on-surface-variant">{item.category}</Box>
                                </Flex>
                            </Flex>
                        </Box>
                    ))}
                </Grid>
            </Box>
        </Layout>
    );
};

export default Dictionary;
