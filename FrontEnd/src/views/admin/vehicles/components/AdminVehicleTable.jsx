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
    default: return "gray";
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

export default function AdminVehicleTable({ tableData, refreshData }) {
  const toast = useToast();

  const handleStatusChange = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API_BASE_URL}/api/admin/vehicles/${id}/status`, 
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
        <Heading size="md">Tất cả xe trong tòa nhà</Heading>
      </CardHeader>
      <CardBody overflowX="auto">
        {tableData.length === 0 ? (
          <Text textAlign="center" color="gray.500" py={5}>Chưa có cư dân nào đăng ký xe.</Text>
        ) : (
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Căn hộ</Th>
                <Th>Biển số</Th>
                <Th>Loại xe</Th>
                <Th>Tên xe</Th>
                <Th>Màu sắc</Th>
                <Th>Trạng thái</Th>
                <Th>Hành động</Th>
              </Tr>
            </Thead>
            <Tbody>
              {tableData.map((row) => (
                <Tr key={row.id}>
                  <Td fontWeight="bold">{row.apartmentNumber}</Td>
                  <Td fontWeight="bold" color="blue.600">{row.licensePlate}</Td>
                  <Td>{getVehicleTypeLabel(row.vehicleType)}</Td>
                  <Td>{row.vehicleName}</Td>
                  <Td>{row.color}</Td>
                  <Td>
                    <Badge colorScheme={getStatusColor(row.status)} p={2} borderRadius="md">
                      {row.status === 'PENDING' ? 'Chờ duyệt' : 
                       row.status === 'APPROVED' ? 'Đã cấp thẻ' : 'Từ chối'}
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
