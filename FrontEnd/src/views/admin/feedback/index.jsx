import { Box, SimpleGrid, Flex, Text } from "@chakra-ui/react";
import AdminFeedbackTable from "./components/AdminFeedbackTable";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

export default function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);

  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_BASE_URL}/api/admin/feedbacks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFeedbacks(response.data);
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      <Flex mb="20px" justifyContent="space-between" align="center">
        <Text fontSize="2xl" fontWeight="bold">
          Quản lý Yêu cầu & Phản ánh của Cư dân
        </Text>
      </Flex>
      
      <SimpleGrid mb="20px" columns={{ sm: 1, md: 1 }} spacing={{ base: "20px", xl: "20px" }}>
        <AdminFeedbackTable tableData={feedbacks} refreshData={fetchData} />
      </SimpleGrid>
    </Box>
  );
}
