import React from 'react';
import { Box, Heading, Text, Flex, VStack, Button, Progress, Badge, Grid } from '@chakra-ui/react';
import { router } from '@inertiajs/react';
import Layout from './Layout';
import useIsDesktop from '../../../hooks/useIsDesktop';

const EmailWriting = () => {
    const isDesktop = useIsDesktop(992);
    
    const modules = [
        { id: 1, title: 'ইমেল লেখার প্রাথমিক নিয়মাবলী', duration: '10 mins', status: 'completed' },
        { id: 2, title: 'ফরমাল বনাম ইনফরমাল ইমেল', duration: '15 mins', status: 'completed' },
        { id: 3, title: 'প্রভাবশালী সাবজেক্ট লাইন তৈরি', duration: '12 mins', status: 'active' },
        { id: 4, title: 'ইমেল বডি স্ট্রাকচার', duration: '20 mins', status: 'upcoming' },
        { id: 5, title: 'কল টু অ্যাকশন (CTA) এর গুরুত্ব', duration: '8 mins', status: 'upcoming' },
    ];

    return (
        <Layout>
            {/* Header */}
            <Flex align="center" mb={8} gap={4}>
                <Button 
                    variant="ghost" 
                    p={0} 
                    onClick={() => router.visit('/dokkhota-home')}
                    _hover={{ bg: 'transparent', transform: 'translateX(-4px)' }}
                >
                    <Box as="span" className="material-symbols-outlined" fontSize="3xl">arrow_back</Box>
                </Button>
                <Heading size="lg" fontFamily="heading" fontWeight="bold">প্রফেশনাল ইমেল রাইটিং</Heading>
            </Flex>

            {/* Video / Hero Section */}
            <Box mb={10} position="relative" borderRadius="2xl" overflow="hidden" boxShadow="2xl">
                <Box position="relative" pt="56.25%" bg="brand.on-surface">
                    <Flex position="absolute" top="0" left="0" w="full" h="full" align="center" justify="center" direction="column">
                        <Box 
                            as="button" 
                            w="20" h="20" 
                            bg="brand.primary" 
                            color="brand.on-primary" 
                            borderRadius="full" 
                            display="flex" 
                            alignItems="center" 
                            justifyContent="center"
                            boxShadow="0 0 20px rgba(198, 255, 0, 0.4)"
                            _hover={{ transform: 'scale(1.1)' }}
                            transition="transform 0.2s"
                        >
                            <Box as="span" className="material-symbols-outlined" fontSize="4xl">play_arrow</Box>
                        </Box>
                        <Text color="white" mt={4} fontWeight="bold">ভিডিওটি প্লে করুন</Text>
                    </Flex>
                </Box>
            </Box>

            {/* Content Tabs & Progress */}
            <Grid templateColumns={isDesktop ? "2fr 1fr" : "1fr"} gap={8}>
                <Box>
                    <Heading size="md" mb={6} display="flex" alignItems="center" gap={2}>
                        <Box as="span" w="2" h="6" bg="brand.primary" borderRadius="full" />
                        কোর্স আউটলাইন
                    </Heading>
                    
                    <VStack spacing={4} align="stretch">
                        {modules.map((module) => (
                            <Flex 
                                key={module.id} 
                                p={5} 
                                bg={module.status === 'active' ? 'brand.surface-container-highest' : 'brand.surface-container-low'} 
                                borderRadius="xl" 
                                border="1px solid" 
                                borderColor={module.status === 'active' ? 'brand.primary' : 'transparent'}
                                align="center"
                                justify="space-between"
                                cursor="pointer"
                                transition="all 0.2s"
                                _hover={{ transform: 'translateY(-2px)', boxShadow: 'md' }}
                            >
                                <Flex align="center" gap={4}>
                                    <Box 
                                        w="10" h="10" 
                                        borderRadius="full" 
                                        bg={module.status === 'completed' ? 'brand.primary' : 'brand.surface-container-high'} 
                                        color={module.status === 'completed' ? 'brand.on-primary' : 'brand.on-surface-variant'}
                                        display="flex" 
                                        alignItems="center" 
                                        justifyContent="center"
                                    >
                                        {module.status === 'completed' ? (
                                            <Box as="span" className="material-symbols-outlined" fontSize="xl">check</Box>
                                        ) : (
                                            <Text fontWeight="bold">{module.id}</Text>
                                        )}
                                    </Box>
                                    <Box>
                                        <Text fontWeight="bold" color="brand.on-surface">{module.title}</Text>
                                        <Text fontSize="xs" color="brand.on-surface-variant">{module.duration}</Text>
                                    </Box>
                                </Flex>
                                {module.status === 'active' && (
                                    <Badge colorScheme="lime" variant="solid" borderRadius="full" px={2}>এখন চলছে</Badge>
                                )}
                            </Flex>
                        ))}
                    </VStack>
                </Box>

                <Box>
                    <Box bg="brand.surface-container-highest" p={6} borderRadius="2xl" position={isDesktop ? "sticky" : "relative"} top="4">
                        <Heading size="sm" mb={4}>আপনার অগ্রগতি</Heading>
                        <Flex justify="space-between" mb={2} fontSize="sm">
                            <Text>৬২% সম্পন্ন</Text>
                            <Text fontWeight="bold">৩/৫ মডিউল</Text>
                        </Flex>
                        <Progress value={62} size="sm" borderRadius="full" colorScheme="lime" bg="brand.surface-container-high" mb={6} />
                        
                        <VStack spacing={4} align="stretch">
                            <Button w="full" leftIcon={<Box as="span" className="material-symbols-outlined">download</Box>} variant="outline" borderColor="brand.secondary" color="brand.on-surface">
                                রিসোর্স ডাউনলোড করুন
                            </Button>
                            <Button w="full" bg="brand.primary" color="brand.on-primary" _hover={{ bg: 'brand.primary-container' }}>
                                কুইজ শুরু করুন
                            </Button>
                        </VStack>
                    </Box>
                </Box>
            </Grid>
        </Layout>
    );
};

export default EmailWriting;
