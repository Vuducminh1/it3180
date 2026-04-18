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
      return <Badge colorScheme="yellow" p={2} borderRadius="md">Chờ duyệt</Badge>;
    case "APPROVED":
      return <Badge colorScheme="green" p={2} borderRadius="md">Đã duyệt</Badge>;
    case "REJECTED":
      return <Badge colorScheme="red" p={2} borderRadius="md">Từ chối</Badge>;
    default:
      return <Badge colorScheme="gray" p={2} borderRadius="md">{status}</Badge>;
  }
};

const getVehicleTypeLabel = (type) => {
  switch(type) {
    case "CAR": return "Ô tô";
    case "MOTORBIKE": return "Xe máy";
    case "BICYCLE": return "Xe đạp";
    default: return type;
  }
}

export default function VehicleTable({ tableData }) {
  return (
    <Card boxShadow="sm" borderRadius="xl">
      <CardHeader>
        <Heading size="md">Danh sách xe đã đăng ký</Heading>
      </CardHeader>
      <CardBody overflowX="auto">
        {tableData.length === 0 ? (
          <Text textAlign="center" color="gray.500" py={5}>Bạn chưa đăng ký thẻ xe nào.</Text>
        ) : (
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Biển số xe</Th>
                <Th>Tên xe</Th>
                <Th>Loại xe</Th>
                <Th>Màu sắc</Th>
                <Th>Căn hộ</Th>
                <Th>Trạng thái</Th>
              </Tr>
            </Thead>
            <Tbody>
              {tableData.map((row) => (
                <Tr key={row.id}>
                  <Td fontWeight="bold">{row.licensePlate}</Td>
                  <Td>{row.vehicleName}</Td>
                  <Td>{getVehicleTypeLabel(row.vehicleType)}</Td>
                  <Td>{row.color}</Td>
                  <Td>{row.apartmentNumber}</Td>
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
