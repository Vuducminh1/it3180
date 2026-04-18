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
  useToast
} from "@chakra-ui/react";
import React from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

const getStatusColor = (status) => {
  switch (status) {
    case "PENDING": return "yellow";
    case "IN_PROGRESS": return "blue";
    case "RESOLVED": return "green";
    default: return "gray";
  }
};

const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("vi-VN", {
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit"
  });
};

export default function AdminFeedbackTable({ tableData, refreshData }) {
  const toast = useToast();

  const handleStatusChange = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API_BASE_URL}/api/admin/feedbacks/${id}/status`, 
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
        <Heading size="md">Danh sách tất cả phản ánh</Heading>
      </CardHeader>
      <CardBody overflowX="auto">
        {tableData.length === 0 ? (
          <Text textAlign="center" color="gray.500" py={5}>Chưa có yêu cầu nào từ cư dân.</Text>
        ) : (
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Mã YC</Th>
                <Th>Căn hộ</Th>
                <Th>Tiêu đề</Th>
                <Th>Nội dung</Th>
                <Th>Ngày gửi</Th>
                <Th>Trạng thái</Th>
                <Th>Hành động</Th>
              </Tr>
            </Thead>
            <Tbody>
              {tableData.map((row) => (
                <Tr key={row.id}>
                  <Td fontWeight="bold">#{row.id}</Td>
                  <Td>{row.apartmentNumber}</Td>
                  <Td fontWeight="500">{row.title}</Td>
                  <Td maxWidth="250px" isTruncated>{row.content}</Td>
                  <Td>{formatDate(row.createdAt)}</Td>
                  <Td>
                    <Badge colorScheme={getStatusColor(row.status)} p={2} borderRadius="md">
                      {row.status === 'PENDING' ? 'Chờ xử lý' : 
                       row.status === 'IN_PROGRESS' ? 'Đang xử lý' : 'Đã hoàn thành'}
                    </Badge>
                  </Td>
                  <Td>
                    <Select 
                      size="sm" 
                      value={row.status} 
                      onChange={(e) => handleStatusChange(row.id, e.target.value)}
                      width="130px"
                    >
                      <option value="PENDING">Chờ xử lý</option>
                      <option value="IN_PROGRESS">Đang xử lý</option>
                      <option value="RESOLVED">Đã hoàn thành</option>
                    </Select>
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
