import React from 'react';
import { Box, Flex, HStack, Image, Text, IconButton, Center, Container, Circle } from '@chakra-ui/react';
import { router, usePage } from '@inertiajs/react';
import useIsDesktop from '../../hooks/useIsDesktop';

const TopAppBar = () => {
    const { url } = usePage();
    
    return (
        <Flex 
            position="fixed" 
            top="0" 
            left={{ base: 0, md: "280px" }}
            right={0}
            w="auto" 
            zIndex="50" 
            justify="space-between" 
            align="center" 
            px={6} 
            h="5rem"
            bg="rgba(255, 255, 255, 0.8)"
            backdropFilter="blur(24px)"
            boxShadow="0 4px 30px rgba(0,0,0,0.06)"
        >
            <HStack spacing={3}>
                <Box w="10" h="10" borderRadius="full" overflow="hidden" border="2px solid" borderColor="brand.primary-container" boxShadow="lg">
                    <Image 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqKAuFP6ppaa6eUrO1iZIunb00A9mYW5nJiATwZhyfG9uqefyzup7hs2jB5-4q3A_OpzenKAZkOGbmdodHJJvwHyIyDVe5Ef6D8CDTrJJvUnQn_GlG_IV5lSMaOqyQMLmTpv4qbNAclrXeecxBE6TFf4RfQI5z_OzAwvxyITw_AOtQL5cOB9iJsvXD6_C9l1LKgv02-BJxYcVWzNIyS5ZM2Qycxhz9AxvSOXHsk_s9HCK3-h5bbkaq_33CQLC_fLA-cIaJ0-9Y" 
                        w="full" 
                        h="full" 
                        objectFit="cover" 
                    />
                </Box>
                <Text fontSize="2xl" fontWeight="black" fontStyle="italic" fontFamily="heading" color="zinc.900" letterSpacing="tight">
                    DOKHOTA
                </Text>
            </HStack>
            
            <Flex 
                as="button"
                position="relative"
                align="center" 
                justify="center" 
                w="10" 
                h="10" 
                borderRadius="full" 
                bg="brand.surface-container-high" 
                color="#C6FF00"
                _hover={{ opacity: 0.8 }}
                transition="opacity 0.2s"
            >
                <Box as="span" className="material-symbols-outlined">local_fire_department</Box>
                <Flex 
                    position="absolute" 
                    top="-1" 
                    right="-1" 
                    bg="brand.error" 
                    color="brand.on-error" 
                    fontSize="10px" 
                    fontWeight="bold" 
                    w="4" 
                    h="4" 
                    align="center" 
                    justify="center" 
                    borderRadius="full"
                >
                    3
                </Flex>
            </Flex>
        </Flex>
    );
};

const Sidebar = () => {
    const { url } = usePage();
    const navItems = [
        { path: '/dokkhota-home', icon: 'home', label: 'হোম' },
        { path: '/quizzes', icon: 'school', label: 'কুইজ' },
        { path: '/email-writing', icon: 'mail', label: 'ইমেল রাইটিং' },
        { path: '/email-templates', icon: 'description', label: 'টেম্পলেট' },
        { path: '/dictionary', icon: 'menu_book', label: 'অভিধান' },
        { path: '/interview-guide', icon: 'psychology', label: 'ইন্টারভিউ গাইড' },
    ];

    return (
        <Box 
            position="fixed" 
            left={0} 
            top={0} 
            bottom={0} 
            w="280px" 
            bg="brand.surface-container-low" 
            borderRight="1px solid" 
            borderColor="rgba(171,173,174,0.15)"
            p={6}
            zIndex={100}
        >
            <HStack spacing={3} mb={12}>
                <Circle size="12" bg="#C6FF00" color="black" boxShadow="0 0 20px #C6FF00">
                    <Box as="span" className="material-symbols-outlined">auto_fix_high</Box>
                </Circle>
                <Text fontSize="2xl" fontWeight="black" fontStyle="italic" fontFamily="heading" color="zinc.900" letterSpacing="tight">
                    DOKHOTA
                </Text>
            </HStack>

            <Flex direction="column" gap={2}>
                {navItems.map((item) => {
                    const isActive = url.startsWith(item.path);
                    return (
                        <Flex 
                            key={item.path}
                            onClick={() => router.visit(item.path)}
                            align="center"
                            gap={4}
                            px={6}
                            py={4}
                            borderRadius="xl"
                            cursor="pointer"
                            bg={isActive ? "#C6FF00" : "transparent"}
                            color={isActive ? "black" : "brand.on-surface-variant"}
                            boxShadow={isActive ? "0 4px 15px rgba(198,255,0,0.4)" : "none"}
                            _hover={!isActive ? { bg: "brand.surface-container-high" } : {}}
                            transition="all 0.2s"
                        >
                            <Box as="span" className={isActive ? "material-symbols-outlined fill-icon" : "material-symbols-outlined"} fontSize="2xl">
                                {item.icon}
                            </Box>
                            <Text fontWeight="bold" fontSize="md">{item.label}</Text>
                        </Flex>
                    );
                })}
            </Flex>
        </Box>
    );
};

const BottomNav = () => {
    const { url } = usePage();
    const navItems = [
        { path: '/dokkhota-home', icon: 'home', label: 'হোম' },
        { path: '/quizzes', icon: 'school', label: 'কুইজ' },
        { path: '/email-templates', icon: 'handyman', label: 'সরঞ্জাম' }, // Using description icon in UI but handyman label/path for mapping
        { path: '/profile', icon: 'person', label: 'প্রোফাইল' },
    ];

    return (
        <Flex 
            position="fixed" 
            bottom="0" 
            w="full" 
            zIndex="50" 
            justify="space-around" 
            align="center" 
            pt={4} 
            pb={8} 
            px={4} 
            bg="rgba(255, 255, 255, 0.9)" 
            backdropFilter="blur(24px)"
            borderTopRadius="3rem"
            boxShadow="0 -10px 40px rgba(198,255,0,0.08)"
        >
            {navItems.map((item) => {
                const isActive = url.startsWith(item.path);
                
                if (isActive) {
                    return (
                        <Flex 
                            key={item.path}
                            direction="column" 
                            align="center" 
                            justify="center"
                            bg="#C6FF00"
                            color="black"
                            borderRadius="full"
                            px={5}
                            py={2}
                            transform="scale(1.1)"
                            boxShadow="0 0 20px #C6FF00"
                            onClick={() => router.visit(item.path)}
                        >
                            <Box as="span" className="material-symbols-outlined fill-icon" fontSize="2xl">{item.icon}</Box>
                            <Text fontFamily="body" fontWeight="bold" fontSize="10px" textTransform="uppercase" letterSpacing="widest" mt={1}>
                                {item.label}
                            </Text>
                        </Flex>
                    )
                }

                return (
                    <Flex 
                        key={item.path}
                        direction="column" 
                        align="center" 
                        justify="center"
                        color="gray.400"
                        _hover={{ color: "#C6FF00" }}
                        transition="colors 0.2s"
                        onClick={() => router.visit(item.path)}
                    >
                        <Box as="span" className="material-symbols-outlined" fontSize="2xl">{item.icon}</Box>
                        <Text fontFamily="body" fontWeight="bold" fontSize="10px" textTransform="uppercase" letterSpacing="widest" mt={1}>
                            {item.label}
                        </Text>
                    </Flex>
                );
            })}
        </Flex>
    );
};

const Layout = ({ children }) => {
    const isDesktop = useIsDesktop(768);

    return (
        <Box minH="100vh" bg="#FAFAFA" className="bg-wavy">
            {isDesktop ? (
                <>
                    <Sidebar />
                    <TopAppBar />
                    <Box 
                        ml="280px" 
                        pt="7rem" 
                        px={10} 
                        pb={20}
                        transition="all 0.3s"
                    >
                        <Container maxW="6xl">
                            {children}
                        </Container>
                    </Box>
                </>
            ) : (
                <>
                    <TopAppBar />
                    <Box pt="6.5rem" px={4} pb="120px" maxW="lg" mx="auto">
                        {children}
                    </Box>
                    <BottomNav />
                </>
            )}
        </Box>
    );
};

export default Layout;
