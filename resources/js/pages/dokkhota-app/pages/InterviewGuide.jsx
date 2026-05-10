import React from 'react';
import { Box, Heading, Text, Flex, VStack, Button, Icon, Grid, Badge, Circle } from '@chakra-ui/react';
import { router } from '@inertiajs/react';
import Layout from './Layout';
import useIsDesktop from '../../../hooks/useIsDesktop';

const InterviewGuide = () => {
    const isDesktop = useIsDesktop(768);
    const isLargeDesktop = useIsDesktop(1200);

    const tips = [
        { id: 1, title: 'কোম্পানি সম্পর্কে গবেষণা করুন', icon: 'search' },
        { id: 2, title: 'পোশাক নির্বাচনের সতর্কতা', icon: 'apparel' },
        { id: 3, title: 'বডি ল্যাঙ্গুয়েজ উন্নত করুন', icon: 'accessibility_new' },
        { id: 4, title: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি', icon: 'help' },
    ];

    const questions = [
        { q: 'আপনার সম্পর্কে কিছু বলুন', a: 'আপনার পড়াশোনা এবং কাজের অভিজ্ঞতা সংক্ষেপে বলুন।' },
        { q: 'আমরা আপনাকে কেন নিয়োগ দেব?', a: 'আপনার দক্ষতা কীভাবে কোম্পানির উপকারে আসবে তা ব্যাখ্যা করুন।' },
        { q: 'আপনার দুর্বলতা কী?', a: 'এমন কিছু বলুন যা আপনি উন্নত করার চেষ্টা করছেন।' },
    ];

    return (
        <Layout>
            <Flex align="center" mb={8} gap={4}>
                <Button 
                    variant="ghost" 
                    p={0} 
                    onClick={() => router.visit('/dokkhota-home')}
                    _hover={{ bg: 'transparent', transform: 'translateX(-4px)' }}
                >
                    <Box as="span" className="material-symbols-outlined" fontSize="3xl">arrow_back</Box>
                </Button>
                <Heading size="lg" fontFamily="heading" fontWeight="bold">ইন্টারভিউ গাইড</Heading>
            </Flex>

            {/* Top Tips Grid */}
            <Grid templateColumns={isLargeDesktop ? "repeat(4, 1fr)" : isDesktop ? "repeat(2, 1fr)" : "repeat(2, 1fr)"} gap={4} mb={12}>
                {tips.map((tip) => (
                    <VStack 
                        key={tip.id} 
                        p={6} 
                        bg="brand.surface-container-low" 
                        borderRadius="2xl" 
                        align="center" 
                        spacing={4}
                        border="1px solid"
                        borderColor="transparent"
                        _hover={{ borderColor: 'brand.primary', bg: 'brand.surface-container-high' }}
                        cursor="pointer"
                    >
                        <Circle size="12" bg="brand.primary-container" color="brand.on-primary-container">
                            <Box as="span" className="material-symbols-outlined">{tip.icon}</Box>
                        </Circle>
                        <Text textAlign="center" fontWeight="bold" fontSize="sm">{tip.title}</Text>
                    </VStack>
                ))}
            </Grid>

            {/* Preparation Guide Section */}
            <Box mb={12}>
                <Heading size="md" mb={6} display="flex" alignItems="center" gap={2}>
                    <Box as="span" w="2" h="6" bg="#ffb74d" borderRadius="full" />
                    ইন্টারভিউ প্রস্তুতির ধাপসমূহ
                </Heading>
                
                <VStack spacing={6} align="stretch">
                    <Box position="relative" pl={12}>
                        <Circle position="absolute" left="0" top="0" size="8" bg="brand.primary" color="brand.on-primary" fontWeight="bold">1</Circle>
                        <Heading size="sm" mb={2}>নিজেকে জানুন</Heading>
                        <Text color="brand.on-surface-variant">আপনার শক্তি, দুর্বলতা এবং ক্যারিয়ারের লক্ষ্যগুলো লিখে ফেলুন।</Text>
                    </Box>
                    <Box position="relative" pl={12}>
                        <Circle position="absolute" left="0" top="0" size="8" bg="brand.primary" color="brand.on-primary" fontWeight="bold">2</Circle>
                        <Heading size="sm" mb={2}>কোম্পানি স্টাডি</Heading>
                        <Text color="brand.on-surface-variant">কোম্পানির ভিশন, মিশন এবং রিসেন্ট প্রজেক্ট সম্পর্কে ধারণা নিন।</Text>
                    </Box>
                    <Box position="relative" pl={12}>
                        <Circle position="absolute" left="0" top="0" size="8" bg="brand.primary" color="brand.on-primary" fontWeight="bold">3</Circle>
                        <Heading size="sm" mb={2}>মক ইন্টারভিউ</Heading>
                        <Text color="brand.on-surface-variant">আয়নার সামনে দাঁড়িয়ে কথা বলার প্র্যাকটিস করুন অথবা বন্ধুদের সাহায্য নিন।</Text>
                    </Box>
                </VStack>
            </Box>

            {/* Common Questions */}
            <Box bg="brand.surface-container-highest" p={8} borderRadius="3xl" maxW={isDesktop ? "800px" : "full"}>
                <Heading size="md" mb={6}>সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)</Heading>
                <VStack align="stretch" spacing={6}>
                    {questions.map((item, idx) => (
                        <Box key={idx}>
                            <Text fontWeight="bold" color="brand.on-surface" mb={1}>
                                <Text as="span" color="brand.primary" mr={2}>Q:</Text>
                                {item.q}
                            </Text>
                            <Text color="brand.on-surface-variant" fontSize="sm" pl={6}>
                                <Text as="span" fontWeight="bold" mr={2}>A:</Text>
                                {item.a}
                            </Text>
                        </Box>
                    ))}
                </VStack>
                <Button mt={8} variant="outline" borderColor="brand.on-surface" color="brand.on-surface" w={isDesktop ? "auto" : "full"}>
                    সবগুলো প্রশ্ন দেখুন
                </Button>
            </Box>
        </Layout>
    );
};

export default InterviewGuide;
