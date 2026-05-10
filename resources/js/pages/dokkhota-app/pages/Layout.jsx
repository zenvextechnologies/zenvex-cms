import React from 'react';
import { Box, Flex, Text, HStack, Circle, IconButton, Container } from '@chakra-ui/react';
import { router, usePage } from '@inertiajs/react';
import useIsDesktop from '../../../hooks/useIsDesktop';

const Layout = ({ children }) => {
    const { url } = usePage();
    const isDesktop = useIsDesktop(768);

    const navItems = [
        { label: 'হোম', icon: 'home', path: '/dokkhota-home' },
        { label: 'কুইজ', icon: 'school', path: '/quizzes' },
        { label: 'সরঞ্জাম', icon: 'construction', path: '/email-templates' },
        { label: 'প্রোফাইল', icon: 'person', path: '/profile' },
    ];

    const isActive = (path) => url.startsWith(path);

    return (
        <Box minH="100vh" bg="brand.surface">
            {/* Top Header - Always visible but styled for desktop/mobile */}
            <Box 
                as="header" 
                position="sticky" 
                top="0" 
                zIndex="1000" 
                bg="white" 
                borderBottom="1px solid" 
                borderColor="brand.surface-container-high"
                py={4}
            >
                <Container maxW="container.xl">
                    <Flex align="center" justify="space-between">
                        {/* Logo */}
                        <Flex align="center" gap={2} cursor="pointer" onClick={() => router.visit('/dokkhota-home')}>
                            <Circle size="10" bg="brand.primary">
                                <Box as="span" className="material-symbols-outlined" color="brand.on-primary">school</Box>
                            </Circle>
                            <Text fontSize="xl" fontWeight="900" letterSpacing="tighter" color="brand.on-surface">
                                DOKKHOTA
                            </Text>
                        </Flex>

                        {/* Desktop Navigation Links */}
                        {isDesktop && (
                            <HStack spacing={8}>
                                {navItems.map((item) => (
                                    <Text
                                        key={item.path}
                                        cursor="pointer"
                                        fontWeight={isActive(item.path) ? "bold" : "medium"}
                                        color={isActive(item.path) ? "brand.primary" : "brand.on-surface-variant"}
                                        onClick={() => router.visit(item.path)}
                                        _hover={{ color: "brand.primary" }}
                                        transition="color 0.2s"
                                        fontSize="sm"
                                    >
                                        {item.label}
                                    </Text>
                                ))}
                            </HStack>
                        )}

                        {/* Right Side Icons */}
                        <HStack spacing={4}>
                            <IconButton
                                variant="ghost"
                                borderRadius="full"
                                icon={<Box as="span" className="material-symbols-outlined">notifications</Box>}
                                aria-label="Notifications"
                            />
                            <Circle size="10" bg="brand.surface-container-highest" cursor="pointer">
                                <Box as="span" className="material-symbols-outlined">person</Box>
                            </Circle>
                        </HStack>
                    </Flex>
                </Container>
            </Box>

            {/* Main Content Area */}
            <Container maxW="container.xl" py={{ base: 6, md: 10 }} pb={isDesktop ? 10 : "100px"}>
                {children}
            </Container>

            {/* Mobile Bottom Navigation - ONLY on Mobile */}
            {!isDesktop && (
                <Box 
                    position="fixed" 
                    bottom="0" 
                    left="0" 
                    right="0" 
                    bg="white" 
                    borderTop="1px solid" 
                    borderColor="brand.surface-container-high"
                    px={4}
                    py={2}
                    zIndex="1000"
                    boxShadow="0 -4px 12px rgba(0,0,0,0.05)"
                >
                    <HStack justify="space-around" align="center">
                        {navItems.map((item) => {
                            const active = isActive(item.path);
                            return (
                                <Flex 
                                    key={item.path}
                                    direction="column" 
                                    align="center" 
                                    cursor="pointer"
                                    onClick={() => router.visit(item.path)}
                                >
                                    <Box 
                                        p={2}
                                        borderRadius="full"
                                        bg={active ? "brand.primary" : "transparent"}
                                        color={active ? "brand.on-primary" : "brand.on-surface-variant"}
                                        transition="all 0.2s"
                                        boxShadow={active ? "0 4px 10px rgba(198, 255, 0, 0.4)" : "none"}
                                        mb={1}
                                    >
                                        <Box as="span" className="material-symbols-outlined" fontSize="24px">
                                            {item.icon}
                                        </Box>
                                    </Box>
                                    <Text fontSize="10px" fontWeight="bold" color={active ? "brand.on-surface" : "brand.on-surface-variant"}>
                                        {item.label}
                                    </Text>
                                </Flex>
                            );
                        })}
                    </HStack>
                </Box>
            )}
        </Box>
    );
};

export default Layout;
