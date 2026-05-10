import React, { useState } from 'react';
import { Box, Heading, Text, Flex, Input, InputGroup, InputLeftElement, VStack, Accordion, AccordionItem, AccordionButton, AccordionPanel, AccordionIcon, Button } from '@chakra-ui/react';
import { router } from '@inertiajs/react';
import Layout from './Layout';
import useIsDesktop from '../../../hooks/useIsDesktop';

const Dictionary = () => {
    const [search, setSearch] = useState('');
    const isDesktop = useIsDesktop(768);
    
    const words = [
        { term: 'ASAP', definition: 'As Soon As Possible (যত দ্রুত সম্ভব)', example: 'Please send the report ASAP.' },
        { term: 'FYI', definition: 'For Your Information (আপনার অবগতির জন্য)', example: 'FYI, the meeting has been rescheduled.' },
        { term: 'CTA', definition: 'Call To Action (কোন কাজ করার জন্য অনুরোধ)', example: 'Add a clear CTA at the end of the email.' },
        { term: 'BCC', definition: 'Blind Carbon Copy (গোপন অনুলিপি)', example: 'Use BCC to protect recipients\' privacy.' },
        { term: 'ETA', definition: 'Estimated Time of Arrival (পৌঁছানোর আনুমানিক সময়)', example: 'What is your ETA for the project completion?' },
        { term: 'Soft Skills', definition: 'ব্যক্তিগত আচরণ ও যোগাযোগের দক্ষতা', example: 'Communication is a vital soft skill.' },
        { term: 'Hard Skills', definition: 'কারিগরি বা প্রযুক্তিগত দক্ষতা', example: 'Coding is a hard skill.' },
    ];

    const filteredWords = words.filter(w => 
        w.term.toLowerCase().includes(search.toLowerCase()) || 
        w.definition.toLowerCase().includes(search.toLowerCase())
    );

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
                <Heading size="lg" fontFamily="heading" fontWeight="bold">ব্যবহারিক অভিধান</Heading>
            </Flex>

            <Box mb={10} maxW={isDesktop ? "600px" : "full"}>
                <InputGroup size="lg">
                    <InputLeftElement pointerEvents="none">
                        <Box as="span" className="material-symbols-outlined" color="brand.on-surface-variant">search</Box>
                    </InputLeftElement>
                    <Input 
                        placeholder="শব্দ বা অর্থ খুঁজুন..." 
                        bg="brand.surface-container-low" 
                        border="none" 
                        borderRadius="xl"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        _focus={{ boxShadow: '0 0 0 2px #C6FF00' }}
                    />
                </InputGroup>
            </Box>

            <VStack align="stretch" spacing={4} maxW={isDesktop ? "800px" : "full"}>
                {filteredWords.length > 0 ? (
                    <Accordion allowMultiple>
                        {filteredWords.map((word, index) => (
                            <AccordionItem key={index} border="none" mb={4} bg="brand.surface-container-low" borderRadius="xl" overflow="hidden">
                                <h2>
                                    <AccordionButton py={4} _hover={{ bg: 'brand.surface-container-high' }}>
                                        <Box flex="1" textAlign="left" fontWeight="bold" fontSize="lg">
                                            {word.term}
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel pb={6} pt={2}>
                                    <Text color="brand.on-surface" mb={4}>
                                        <Text as="span" fontWeight="bold">অর্থ: </Text>{word.definition}
                                    </Text>
                                    <Box p={3} bg="brand.surface" borderRadius="lg" borderLeft="4px solid" borderColor="brand.primary">
                                        <Text fontSize="sm" fontStyle="italic" color="brand.on-surface-variant">
                                            <Text as="span" fontWeight="bold">উদাহরণ: </Text>"{word.example}"
                                        </Text>
                                    </Box>
                                </AccordionPanel>
                            </AccordionItem>
                        ))}
                    </Accordion>
                ) : (
                    <Box textAlign="center" py={10}>
                        <Box as="span" className="material-symbols-outlined" fontSize="5xl" color="brand.surface-container-high" mb={4}>sentiment_dissatisfied</Box>
                        <Text color="brand.on-surface-variant">দুঃখিত, কোনো ফলাফল পাওয়া যায়নি।</Text>
                    </Box>
                )}
            </VStack>
        </Layout>
    );
};

export default Dictionary;
