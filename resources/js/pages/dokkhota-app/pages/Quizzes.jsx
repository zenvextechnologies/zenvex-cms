import React from 'react';
import { Box, Heading, Text, Flex, Grid, Button, Icon, Badge, Image, VStack } from '@chakra-ui/react';
import { router } from '@inertiajs/react';
import Layout from './Layout';
import useIsDesktop from '../../../hooks/useIsDesktop';

const Quizzes = () => {
    const isDesktop = useIsDesktop(768);
    const isLargeDesktop = useIsDesktop(992);

    const quizzes = [
        { id: 1, title: 'ডিজিটাল সাক্ষরতা কুইজ', category: 'ডিজিটাল', questions: 15, time: '10 mins', difficulty: 'Beginner', score: '80%' },
        { id: 2, title: 'প্রফেশনাল ইমেল কুইজ', category: 'ক্যারিয়ার', questions: 10, time: '8 mins', difficulty: 'Intermediate', score: null },
        { id: 3, title: 'আর্থিক সাক্ষরতা কুইজ', category: 'আর্থিক', questions: 20, time: '15 mins', difficulty: 'Beginner', score: null },
        { id: 4, title: 'টাইম ম্যানেজমেন্ট কুইজ', category: 'জীবন দক্ষতা', questions: 12, time: '10 mins', difficulty: 'Advanced', score: null },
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
                <Heading size="lg" fontFamily="heading" fontWeight="bold">কুইজ এবং মূল্যায়ন</Heading>
            </Flex>

            <Grid templateColumns={isLargeDesktop ? "repeat(3, 1fr)" : isDesktop ? "repeat(2, 1fr)" : "1fr"} gap={6} mb={10}>
                {quizzes.map((quiz) => (
                    <Box 
                        key={quiz.id} 
                        bg="brand.surface-container-low" 
                        borderRadius="2xl" 
                        p={6} 
                        position="relative" 
                        overflow="hidden"
                        border="1px solid"
                        borderColor="brand.surface-container-high"
                        _hover={{ transform: 'translateY(-4px)', boxShadow: 'xl', borderColor: 'brand.primary' }}
                        transition="all 0.3s"
                    >
                        <Badge position="absolute" top={4} right={4} colorScheme="lime" borderRadius="full" px={2}>{quiz.category}</Badge>
                        
                        <VStack align="stretch" spacing={4}>
                            <Box w="12" h="12" bg="brand.primary-container" color="brand.on-primary-container" borderRadius="xl" display="flex" alignItems="center" justify="center">
                                <Box as="span" className="material-symbols-outlined">quiz</Box>
                            </Box>
                            
                            <Box>
                                <Heading size="md" mb={1}>{quiz.title}</Heading>
                                <Text fontSize="xs" color="brand.on-surface-variant">{quiz.difficulty} • {quiz.questions} Questions</Text>
                            </Box>
                            
                            <Flex gap={4} fontSize="sm" color="brand.on-surface-variant">
                                <Flex align="center" gap={1}>
                                    <Box as="span" className="material-symbols-outlined" fontSize="sm">schedule</Box>
                                    <Text>{quiz.time}</Text>
                                </Flex>
                                {quiz.score && (
                                    <Flex align="center" gap={1} color="green.500" fontWeight="bold">
                                        <Box as="span" className="material-symbols-outlined" fontSize="sm">military_tech</Box>
                                        <Text>Best: {quiz.score}</Text>
                                    </Flex>
                                )}
                            </Flex>

                            <Button 
                                w="full" 
                                bg={quiz.score ? "brand.surface-container-high" : "brand.primary"} 
                                color={quiz.score ? "brand.on-surface" : "brand.on-primary"}
                                _hover={{ opacity: 0.9 }}
                            >
                                {quiz.score ? 'আবার চেষ্টা করুন' : 'কুইজ শুরু করুন'}
                            </Button>
                        </VStack>
                    </Box>
                ))}
            </Grid>

            {/* Achievements Section */}
            <Box bg="brand.on-surface" color="white" p={8} borderRadius="2xl" position="relative" overflow="hidden">
                <Box position="absolute" top="-10" right="-10" w="64" h="64" bg="brand.primary" borderRadius="full" opacity={0.1} />
                <Flex direction={isDesktop ? "row" : "column"} align="center" justify="space-between" gap={6} position="relative" zIndex={1}>
                    <Box textAlign={isDesktop ? "left" : "center"}>
                        <Heading size="lg" mb={2}>আপনার অর্জন</Heading>
                        <Text opacity={0.8}>আপনি ইতিমধ্যে ৫টি ব্যাজ এবং ৮০০ পয়েন্ট অর্জন করেছেন!</Text>
                    </Box>
                    <Button bg="brand.primary" color="brand.on-primary" size="lg" px={10}>লিডারবোর্ড দেখুন</Button>
                </Flex>
            </Box>
        </Layout>
    );
};

export default Quizzes;
