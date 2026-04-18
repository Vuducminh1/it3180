import { Box, SimpleGrid, Flex, Text, Button, useDisclosure } from "@chakra-ui/react";
import BookingTable from "./components/BookingTable";
import BookingModal from "./components/BookingModal";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { MdAdd } from "react-icons/md";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

export default function UserBooking() {
  const [bookings, setBookings] = useState([]);
  const [apartments, setApartments] = useState([]);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      
      const resBookings = await axios.get(`${API_BASE_URL}/api/bookings/my-bookings`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(resBookings.data);

      const resHome = await axios.get(`${API_BASE_URL}/api/user/home`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApartments(resHome.data?.resident?.apartmentNumbers || []);
      
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      <Flex mb="20px" justifyContent="space-between" align="center">
        <Text fontSize="2xl" fontWeight="bold">
          Đặt chỗ Tiện ích
        </Text>
        <Button 
          colorScheme="brand" 
          leftIcon={<MdAdd />} 
          onClick={onOpen}
          bg="blue.500"
          color="white"
          _hover={{ bg: "blue.600" }}
        >
          Đặt lịch mới
        </Button>
      </Flex>
      
      <SimpleGrid mb="20px" columns={{ sm: 1, md: 1 }} spacing={{ base: "20px", xl: "20px" }}>
        <BookingTable tableData={bookings} />
      </SimpleGrid>

      <BookingModal 
        isOpen={isOpen} 
        onClose={onClose} 
        apartments={apartments}
        refreshData={fetchData}
      />
    </Box>
  );
}
