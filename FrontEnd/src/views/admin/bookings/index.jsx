import { Box, SimpleGrid, Flex, Text } from "@chakra-ui/react";
import AdminBookingTable from "./components/AdminBookingTable";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

export default function AdminBooking() {
  const [bookings, setBookings] = useState([]);

  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_BASE_URL}/api/admin/bookings`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      <Flex mb="20px" justifyContent="space-between" align="center">
        <Text fontSize="2xl" fontWeight="bold">
          Quản lý Lịch Đặt Tiện Ích
        </Text>
      </Flex>
      
      <SimpleGrid mb="20px" columns={{ sm: 1, md: 1 }} spacing={{ base: "20px", xl: "20px" }}>
        <AdminBookingTable tableData={bookings} refreshData={fetchData} />
      </SimpleGrid>
    </Box>
  );
}
