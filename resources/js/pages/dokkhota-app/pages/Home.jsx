import React from 'react';
import { Box, Heading, Text, Flex, Grid, GridItem, Image, Button, Circle } from '@chakra-ui/react';
import { router } from '@inertiajs/react';
import Layout from './Layout';
import useIsDesktop from '../../../hooks/useIsDesktop';

const Home = () => {
    const isDesktop = useIsDesktop(768);

    return (
        <Layout>
            {/* Welcome Text */}
            <Box mb={6}>
                <Heading as="h1" fontSize={{ base: "4xl", md: "5xl" }} fontFamily="heading" fontWeight="900" letterSpacing="tighter" color="brand.on-surface" mb={1}>
                    Hey Reyel
                </Heading>
                <Text color="brand.on-surface-variant" fontFamily="body">
                    আজ আপনার দক্ষতা বৃদ্ধি করতে প্রস্তুত?
                </Text>
            </Box>

            {/* Hero Card: Continue Learning */}
            <Box as="section" mb={10} position="relative">
                {/* Organic highlight blob behind card */}
                <Box 
                    position="absolute" 
                    top="-4" 
                    right="-4" 
                    w="32" 
                    h="32" 
                    bg="brand.primary" 
                    filter="blur(60px)" 
                    opacity="0.2" 
                    zIndex="0"
                    display={isDesktop ? "block" : "none"}
                />

                <Box 
                    bg="brand.surface-container-high" 
                    borderRadius="3xl" 
                    p={{ base: 6, md: 8 }}
                    position="relative"
                    overflow="hidden"
                    boxShadow="sm"
                >
                    <Flex direction={{ base: "column", md: "row" }} justify="space-between" align={{ base: "stretch", md: "center" }} gap={6}>
                        <Box zIndex="1" flex="1">
                            <Box bg="brand.primary-container" color="brand.on-primary-container" px={3} py={1} borderRadius="full" display="inline-block" fontSize="xs" fontWeight="bold" mb={4}>
                                চলমান
                            </Box>
                            <Heading size="lg" mb={2} color="brand.on-surface">প্রফেশনাল ইমেল রাইটিং</Heading>
                            <Text color="brand.on-surface-variant" fontSize="sm" mb={6}>Module 3: Subject Lines that Work</Text>
                            
                            <Box mb={6}>
                                <Flex justify="space-between" mb={2} fontSize="xs" fontWeight="bold">
                                    <Text color="brand.primary">65% Complete</Text>
                                    <Text color="brand.on-surface-variant">15 mins left</Text>
                                </Flex>
                                <Box h="2" bg="brand.surface-container-highest" borderRadius="full">
                                    <Box h="full" w="65%" bg="brand.primary" borderRadius="full" boxShadow="0 0 10px rgba(198, 255, 0, 0.4)" />
                                </Box>
                            </Box>

                            <Button 
                                bg="brand.primary" 
                                color="brand.on-primary" 
                                size="lg" 
                                w={{ base: "full", md: "auto" }}
                                leftIcon={<Box as="span" className="material-symbols-outlined">play_arrow</Box>}
                                _hover={{ bg: "brand.primary", transform: "translateY(-2px)", boxShadow: "xl" }}
                                transition="all 0.2s"
                                onClick={() => router.visit('/email-writing')}
                            >
                                শেখা শুরু করুন
                            </Button>
                        </Box>
                        
                        <Box 
                            w={{ base: "full", md: "40%" }} 
                            h={{ base: "150px", md: "200px" }} 
                            bg="brand.surface-container-highest" 
                            borderRadius="2xl"
                            position="relative"
                            overflow="hidden"
                        >
                            {/* Abstract decorative element for the hero card */}
                            <Box 
                                position="absolute" 
                                top="-10" 
                                right="-10" 
                                w="40" 
                                h="40" 
                                borderRadius="full" 
                                bg="brand.primary" 
                                opacity="0.1" 
                            />
                            <Flex align="center" justify="center" h="full" direction="column" color="brand.on-surface-variant" opacity="0.5">
                                <Box as="span" className="material-symbols-outlined" fontSize="60px">video_library</Box>
                            </Flex>
                        </Box>
                    </Flex>
                </Box>
            </Box>

            {/* Skills Grid */}
            <Box as="section" mb={10}>
                <Heading size="md" mb={6} display="flex" alignItems="center" gap={2}>
                    <Box w="2" h="6" bg="brand.primary" borderRadius="full" />
                    দক্ষতা অন্বেষণ করুন
                </Heading>
                
                <Grid templateColumns={isDesktop ? "repeat(4, 1fr)" : "repeat(2, 1fr)"} gap={{ base: 4, md: 6 }}>
                    {/* Skill 1 */}
                    <Box 
                        bg="brand.surface-container-low" 
                        p={5} 
                        borderRadius="2xl" 
                        cursor="pointer" 
                        transition="all 0.2s"
                        _hover={{ transform: "translateY(-4px)", bg: "white", boxShadow: "xl" }}
                        onClick={() => router.visit('/digital-literacy')}
                    >
                        <Circle size="12" bg="brand.surface-container-highest" mb={4} color="brand.on-surface">
                            <Box as="span" className="material-symbols-outlined">devices</Box>
                        </Circle>
                        <Heading size="sm" mb={1}>ডিজিটাল সাক্ষরতা</Heading>
                        <Text fontSize="xs" color="brand.on-surface-variant">১২টি মডিউল</Text>
                    </Box>

                    {/* Skill 2 */}
                    <Box 
                        bg="brand.surface-container-low" 
                        p={5} 
                        borderRadius="2xl" 
                        cursor="pointer" 
                        transition="all 0.2s"
                        _hover={{ transform: "translateY(-4px)", bg: "white", boxShadow: "xl" }}
                        onClick={() => router.visit('/career-essentials')}
                    >
                        <Circle size="12" bg="brand.surface-container-highest" mb={4} color="brand.on-surface">
                            <Box as="span" className="material-symbols-outlined">work</Box>
                        </Circle>
                        <Heading size="sm" mb={1}>ক্যারিয়ারের মূলকথা</Heading>
                        <Text fontSize="xs" color="brand.on-surface-variant">৮টি মডিউল</Text>
                    </Box>

                    {/* Skill 3 */}
                    <Box 
                        bg="brand.surface-container-low" 
                        p={5} 
                        borderRadius="2xl" 
                        cursor="pointer" 
                        transition="all 0.2s"
                        _hover={{ transform: "translateY(-4px)", bg: "white", boxShadow: "xl" }}
                        onClick={() => router.visit('/financial-literacy')}
                    >
                        <Circle size="12" bg="brand.surface-container-highest" mb={4} color="brand.on-surface">
                            <Box as="span" className="material-symbols-outlined">account_balance_wallet</Box>
                        </Circle>
                        <Heading size="sm" mb={1}>আর্থিক সাক্ষরতা</Heading>
                        <Text fontSize="xs" color="brand.on-surface-variant">১৫টি মডিউল</Text>
                    </Box>

                    {/* Skill 4 */}
                    <Box 
                        bg="brand.surface-container-low" 
                        p={5} 
                        borderRadius="2xl" 
                        cursor="pointer" 
                        transition="all 0.2s"
                        _hover={{ transform: "translateY(-4px)", bg: "white", boxShadow: "xl" }}
                        onClick={() => router.visit('/life-skills')}
                    >
                        <Circle size="12" bg="brand.surface-container-highest" mb={4} color="brand.on-surface">
                            <Box as="span" className="material-symbols-outlined">psychology</Box>
                        </Circle>
                        <Heading size="sm" mb={1}>জীবন দক্ষতা</Heading>
                        <Text fontSize="xs" color="brand.on-surface-variant">১০টি মডিউল</Text>
                    </Box>
                </Grid>
            </Box>

            {/* Quick Tools Section */}
            <Box as="section" mb={10}>
                <Heading size="md" mb={6} display="flex" alignItems="center" gap={2}>
                    <Box w="2" h="6" bg="brand.primary" borderRadius="full" />
                    দ্রুত সরঞ্জাম
                </Heading>
                
                <Flex 
                    gap={{ base: 4, md: 6 }} 
                    overflowX={isDesktop ? "unset" : "auto"} 
                    flexWrap={isDesktop ? "wrap" : "nowrap"}
                    pb={4} 
                    css={{ scrollSnapType: "x mandatory", "&::-webkit-scrollbar": { display: "none" } }} 
                    mx={{ base: "-4", md: "0" }} 
                    px={{ base: "4", md: "0" }}
                >
                    {/* Tool 1 */}
                    <Box 
                        minW={isDesktop ? "calc(25% - 18px)" : "220px"}
                        bg="brand.surface-container-highest" 
                        p={5} 
                        borderRadius="2xl" 
                        boxShadow="sm"
                        cursor="pointer"
                        transition="all 0.2s"
                        _hover={{ transform: "scale(1.02)", boxShadow: "lg" }}
                        onClick={() => router.visit('/email-templates')}
                        scrollSnapAlign="start"
                    >
                        <Flex justify="space-between" align="start" mb={4}>
                            <Box p={2} bg="white" borderRadius="lg" boxShadow="sm">
                                <Box as="span" className="material-symbols-outlined">description</Box>
                            </Box>
                            <Box fontSize="10px" fontWeight="bold" bg="brand.surface" px={2} py={1} borderRadius="full" color="brand.on-surface-variant">TEMPLATE</Box>
                        </Flex>
                        <Heading size="sm" mb={1}>সিভি টেমপ্লেট</Heading>
                        <Text fontSize="xs" color="brand.on-surface-variant">প্রফেশনাল মানের সিভি তৈরি করুন</Text>
                    </Box>

                    {/* Tool 2 */}
                    <Box 
                        minW={isDesktop ? "calc(25% - 18px)" : "220px"}
                        bg="brand.surface-container-highest" 
                        p={5} 
                        borderRadius="2xl" 
                        boxShadow="sm"
                        cursor="pointer"
                        transition="all 0.2s"
                        _hover={{ transform: "scale(1.02)", boxShadow: "lg" }}
                        onClick={() => router.visit('/dictionary')}
                        scrollSnapAlign="start"
                    >
                        <Flex justify="space-between" align="start" mb={4}>
                            <Box p={2} bg="white" borderRadius="lg" boxShadow="sm">
                                <Box as="span" className="material-symbols-outlined">menu_book</Box>
                            </Box>
                            <Box fontSize="10px" fontWeight="bold" bg="brand.surface" px={2} py={1} borderRadius="full" color="brand.on-surface-variant">REFERENCE</Box>
                        </Flex>
                        <Heading size="sm" mb={1}>ব্যবহারিক অভিধান</Heading>
                        <Text fontSize="xs" color="brand.on-surface-variant">গুরুত্বপূর্ণ শব্দের অর্থ জানুন</Text>
                    </Box>

                    {/* Tool 3 */}
                    <Box 
                        minW={isDesktop ? "calc(25% - 18px)" : "220px"}
                        bg="brand.surface-container-highest" 
                        p={5} 
                        borderRadius="2xl" 
                        boxShadow="sm"
                        cursor="pointer"
                        transition="all 0.2s"
                        _hover={{ transform: "scale(1.02)", boxShadow: "lg" }}
                        onClick={() => router.visit('/email-writing')}
                        scrollSnapAlign="start"
                    >
                        <Flex justify="space-between" align="start" mb={4}>
                            <Box p={2} bg="white" borderRadius="lg" boxShadow="sm">
                                <Box as="span" className="material-symbols-outlined">mail</Box>
                            </Box>
                            <Box fontSize="10px" fontWeight="bold" bg="brand.surface" px={2} py={1} borderRadius="full" color="brand.on-surface-variant">COURSE</Box>
                        </Flex>
                        <Heading size="sm" mb={1}>ইমেল রাইটিং</Heading>
                        <Text fontSize="xs" color="brand.on-surface-variant">সঠিকভাবে ইমেল লিখতে শিখুন</Text>
                    </Box>

                    {/* Tool 4 */}
                    <Box 
                        minW={isDesktop ? "calc(25% - 18px)" : "220px"}
                        bg="brand.surface-container-highest" 
                        p={5} 
                        borderRadius="2xl" 
                        boxShadow="sm"
                        cursor="pointer"
                        transition="all 0.2s"
                        _hover={{ transform: "scale(1.02)", boxShadow: "lg" }}
                        onClick={() => router.visit('/interview-guide')}
                        scrollSnapAlign="start"
                    >
                        <Flex justify="space-between" align="start" mb={4}>
                            <Box p={2} bg="white" borderRadius="lg" boxShadow="sm">
                                <Box as="span" className="material-symbols-outlined">groups</Box>
                            </Box>
                            <Box fontSize="10px" fontWeight="bold" bg="brand.surface" px={2} py={1} borderRadius="full" color="brand.on-surface-variant">GUIDE</Box>
                        </Flex>
                        <Heading size="sm" mb={1}>ইন্টারভিউ গাইড</Heading>
                        <Text fontSize="xs" color="brand.on-surface-variant">ইন্টারভিউর জন্য প্রস্তুতি নিন</Text>
                    </Box>
                </Flex>
            </Box>
        </Layout>
    );
};

export default Home;
