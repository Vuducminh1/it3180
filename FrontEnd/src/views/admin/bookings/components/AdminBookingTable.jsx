import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Card,
  CardHeader,
  CardBody,
  Heading,
  Text,
  Select,
  useToast,
  Button,
  HStack
} from "@chakra-ui/react";
import React from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

const getStatusColor = (status) => {
  switch (status) {
    case "PENDING": return "yellow";
    case "APPROVED": return "green";
    case "REJECTED": return "red";
    case "CANCELLED": return "gray";
    default: return "gray";
  }
};

const getFacilityTypeLabel = (type) => {
  switch(type) {
    case "BBQ": return "Khu vực nướng BBQ";
    case "TENNIS_COURT": return "Sân Tennis";
    case "SWIMMING_POOL": return "Hồ bơi";
    case "GYM": return "Phòng Gym";
    case "COMMUNITY_ROOM": return "Phòng sinh hoạt chung";
    default: return type;
  }
}

const getTimeSlotLabel = (slot) => {
  switch(slot) {
    case "MORNING": return "Sáng (08:00-12:00)";
    case "AFTERNOON": return "Chiều (13:00-17:00)";
    case "EVENING": return "Tối (18:00-22:00)";
    default: return slot;
  }
}

const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("vi-VN", {
    year: "numeric", month: "2-digit", day: "2-digit"
  });
};

export default function AdminBookingTable({ tableData, refreshData }) {
  const toast = useToast();

  const handleStatusChange = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API_BASE_URL}/api/admin/bookings/${id}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      toast({
        title: "Cập nhật thành công",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
      refreshData();
    } catch (error) {
      toast({
        title: "Lỗi cập nhật",
        description: error.response?.data?.message || "Đã xảy ra lỗi",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Card boxShadow="sm" borderRadius="xl">
      <CardHeader>
        <Heading size="md">Tất cả lịch đặt tiện ích</Heading>
      </CardHeader>
      <CardBody overflowX="auto">
        {tableData.length === 0 ? (
          <Text textAlign="center" color="gray.500" py={5}>Chưa có lịch đặt tiện ích nào.</Text>
        ) : (
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Tiện ích</Th>
                <Th>Ngày sử dụng</Th>
                <Th>Khung giờ</Th>
                <Th>Căn hộ</Th>
                <Th>Trạng thái</Th>
                <Th>Hành động</Th>
              </Tr>
            </Thead>
            <Tbody>
              {tableData.map((row) => (
                <Tr key={row.id}>
                  <Td fontWeight="bold" color="blue.600">{getFacilityTypeLabel(row.facilityType)}</Td>
                  <Td>{formatDate(row.bookingDate)}</Td>
                  <Td>{getTimeSlotLabel(row.timeSlot)}</Td>
                  <Td fontWeight="bold">{row.apartmentNumber}</Td>
                  <Td>
                    <Badge colorScheme={getStatusColor(row.status)} p={2} borderRadius="md">
                      {row.status === 'PENDING' ? 'Chờ duyệt' : 
                       row.status === 'APPROVED' ? 'Đã duyệt' : 
                       row.status === 'CANCELLED' ? 'Đã hủy' : 'Từ chối'}
                    </Badge>
                  </Td>
                  <Td>
                    {row.status === 'PENDING' ? (
                      <HStack spacing={2}>
                        <Button size="sm" colorScheme="green" onClick={() => handleStatusChange(row.id, "APPROVED")}>Duyệt</Button>
                        <Button size="sm" colorScheme="red" variant="outline" onClick={() => handleStatusChange(row.id, "REJECTED")}>Từ chối</Button>
                      </HStack>
                    ) : (
                      <Select 
                        size="sm" 
                        value={row.status} 
                        onChange={(e) => handleStatusChange(row.id, e.target.value)}
                        width="130px"
                      >
                        <option value="PENDING">Chờ duyệt</option>
                        <option value="APPROVED">Đã duyệt</option>
                        <option value="REJECTED">Từ chối</option>
                        <option value="CANCELLED">Đã hủy</option>
                      </Select>
                    )}
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )}
      </CardBody>
    </Card>
  );
}
