import React from 'react';
import { Box, Heading, Text, Flex, Grid, Button, Icon, Tabs, TabList, TabPanels, Tab, TabPanel, useToast } from '@chakra-ui/react';
import { router } from '@inertiajs/react';
import Layout from './Layout';
import useIsDesktop from '../../../hooks/useIsDesktop';

const EmailTemplates = () => {
    const toast = useToast();
    const isDesktop = useIsDesktop(768);
    const isLargeDesktop = useIsDesktop(1200);

    const templates = [
        { 
            id: 1, 
            category: 'Leave Request', 
            title: 'অসুস্থতার জন্য ছুটির আবেদন', 
            subject: 'Application for Sick Leave - [Your Name]',
            body: 'Dear [Manager Name],\n\nI am writing to inform you that I am unable to attend work today due to illness. I expect to be back by [Date].\n\nSincerely,\n[Your Name]'
        },
        { 
            id: 2, 
            category: 'Job Application', 
            title: 'চাকরির আবেদনের কভার লেটার', 
            subject: 'Application for the position of [Job Title] - [Your Name]',
            body: 'Dear Hiring Manager,\n\nI am excited to apply for the [Job Title] position at [Company Name]. My experience in [Field] makes me a strong candidate...'
        },
        { 
            id: 3, 
            category: 'Formal Inquiry', 
            title: 'তথ্য অনুসন্ধানের জন্য ইমেল', 
            subject: 'Inquiry regarding [Topic]',
            body: 'Hello,\n\nI am writing to inquire about [Details]. Could you please provide more information on [Specific Point]?'
        },
        { 
            id: 4, 
            category: 'Follow Up', 
            title: 'ইন্টারভিউ পরবর্তী ফলো-আপ', 
            subject: 'Thank You - [Job Title] Interview - [Your Name]',
            body: 'Dear [Interviewer Name],\n\nThank you for the opportunity to interview for the [Job Title] role today. I enjoyed learning more about...'
        }
    ];

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        toast({
            title: 'কপি করা হয়েছে!',
            description: 'টেমপ্লেটটি আপনার ক্লিপবোর্ডে কপি করা হয়েছে।',
            status: 'success',
            duration: 3000,
            isClosable: true,
            position: 'top',
        });
    };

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
                <Heading size="lg" fontFamily="heading" fontWeight="bold">ইমেল টেমপ্লেটসমূহ</Heading>
            </Flex>

            <Tabs variant="soft-rounded" colorScheme="lime">
                <TabList mb={8} overflowX={isDesktop ? "unset" : "auto"} pb={2}>
                    <Tab>সবগুলো</Tab>
                    <Tab>ছুটির আবেদন</Tab>
                    <Tab>চাকরি সংক্রান্ত</Tab>
                    <Tab>ফরমাল</Tab>
                </TabList>

                <TabPanels>
                    <TabPanel p={0}>
                        <Grid templateColumns={isLargeDesktop ? "repeat(3, 1fr)" : isDesktop ? "repeat(2, 1fr)" : "1fr"} gap={6}>
                            {templates.map((template) => (
                                <Box 
                                    key={template.id} 
                                    bg="brand.surface-container-low" 
                                    borderRadius="2xl" 
                                    p={6} 
                                    border="1px solid" 
                                    borderColor="brand.surface-container-high"
                                    transition="all 0.2s"
                                    _hover={{ borderColor: 'brand.primary', boxShadow: 'lg' }}
                                >
                                    <Heading size="sm" mb={4} color="brand.primary">
                                        {template.title}
                                    </Heading>
                                    
                                    <Box bg="brand.surface" p={4} borderRadius="xl" mb={4} fontSize="sm">
                                        <Text fontWeight="bold" mb={2}>Subject: {template.subject}</Text>
                                        <Text color="brand.on-surface-variant" whiteSpace="pre-line" noOfLines={4}>{template.body}</Text>
                                    </Box>

                                    <Button 
                                        w="full" 
                                        leftIcon={<Box as="span" className="material-symbols-outlined">content_copy</Box>}
                                        onClick={() => copyToClipboard(`Subject: ${template.subject}\n\n${template.body}`)}
                                        variant="ghost"
                                        color="brand.on-surface"
                                        _hover={{ bg: 'brand.primary-container' }}
                                    >
                                        টেক্সট কপি করুন
                                    </Button>
                                </Box>
                            ))}
                        </Grid>
                    </TabPanel>
                    <TabPanel>
                        <Text color="brand.on-surface-variant">এই ক্যাটাগরিতে আরও টেমপ্লেট শীঘ্রই যুক্ত করা হবে।</Text>
                    </TabPanel>
                    <TabPanel>
                        <Text color="brand.on-surface-variant">এই ক্যাটাগরিতে আরও টেমপ্লেট শীঘ্রই যুক্ত করা হবে।</Text>
                    </TabPanel>
                    <TabPanel>
                        <Text color="brand.on-surface-variant">এই ক্যাটাগরিতে আরও টেমপ্লেট শীঘ্রই যুক্ত করা হবে।</Text>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </Layout>
    );
};

export default EmailTemplates;
