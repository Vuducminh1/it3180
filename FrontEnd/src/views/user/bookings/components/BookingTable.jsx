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
  Text
} from "@chakra-ui/react";
import React from "react";

const getStatusBadge = (status) => {
  switch (status) {
    case "PENDING":
      return <Badge colorScheme="yellow" p={2} borderRadius="md">Chờ xác nhận</Badge>;
    case "APPROVED":
      return <Badge colorScheme="green" p={2} borderRadius="md">Đã xác nhận</Badge>;
    case "REJECTED":
      return <Badge colorScheme="red" p={2} borderRadius="md">Từ chối</Badge>;
    case "CANCELLED":
      return <Badge colorScheme="gray" p={2} borderRadius="md">Đã hủy</Badge>;
    default:
      return <Badge colorScheme="gray" p={2} borderRadius="md">{status}</Badge>;
  }
};

const getFacilityTypeLabel = (type) => {
  switch(type) {
    case "BBQ": return "Khu vực nướng BBQ";
    case "TENNIS_COURT": return "Sân Tennis";
    case "SWIMMING_POOL": return "Hồ bơi";
    case "GYM": return "Phòng Gym";
    case "COMMUNITY_ROOM": return "Phòng sinh hoạt cộng đồng";
    default: return type;
  }
}

const getTimeSlotLabel = (slot) => {
  switch(slot) {
    case "MORNING": return "Buổi sáng (08:00 - 12:00)";
    case "AFTERNOON": return "Buổi chiều (13:00 - 17:00)";
    case "EVENING": return "Buổi tối (18:00 - 22:00)";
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

export default function BookingTable({ tableData }) {
  return (
    <Card boxShadow="sm" borderRadius="xl">
      <CardHeader>
        <Heading size="md">Lịch sử đặt chỗ của bạn</Heading>
      </CardHeader>
      <CardBody overflowX="auto">
        {tableData.length === 0 ? (
          <Text textAlign="center" color="gray.500" py={5}>Bạn chưa đặt lịch tiện ích nào.</Text>
        ) : (
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Tiện ích</Th>
                <Th>Ngày sử dụng</Th>
                <Th>Khung giờ</Th>
                <Th>Căn hộ</Th>
                <Th>Ghi chú</Th>
                <Th>Trạng thái</Th>
              </Tr>
            </Thead>
            <Tbody>
              {tableData.map((row) => (
                <Tr key={row.id}>
                  <Td fontWeight="bold">{getFacilityTypeLabel(row.facilityType)}</Td>
                  <Td>{formatDate(row.bookingDate)}</Td>
                  <Td>{getTimeSlotLabel(row.timeSlot)}</Td>
                  <Td>{row.apartmentNumber}</Td>
                  <Td maxWidth="200px" isTruncated>{row.note}</Td>
                  <Td>{getStatusBadge(row.status)}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )}
      </CardBody>
    </Card>
  );
}
