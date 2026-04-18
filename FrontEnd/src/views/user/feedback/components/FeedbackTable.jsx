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
      return <Badge colorScheme="yellow" p={2} borderRadius="md">Chờ xử lý</Badge>;
    case "IN_PROGRESS":
      return <Badge colorScheme="blue" p={2} borderRadius="md">Đang xử lý</Badge>;
    case "RESOLVED":
      return <Badge colorScheme="green" p={2} borderRadius="md">Đã hoàn thành</Badge>;
    default:
      return <Badge colorScheme="gray" p={2} borderRadius="md">{status}</Badge>;
  }
};

const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
};

export default function FeedbackTable({ tableData }) {
  return (
    <Card boxShadow="sm" borderRadius="xl">
      <CardHeader>
        <Heading size="md">Danh sách yêu cầu của bạn</Heading>
      </CardHeader>
      <CardBody overflowX="auto">
        {tableData.length === 0 ? (
          <Text textAlign="center" color="gray.500" py={5}>Bạn chưa gửi yêu cầu nào.</Text>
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
              </Tr>
            </Thead>
            <Tbody>
              {tableData.map((row) => (
                <Tr key={row.id}>
                  <Td fontWeight="bold">#{row.id}</Td>
                  <Td>{row.apartmentNumber}</Td>
                  <Td fontWeight="500">{row.title}</Td>
                  <Td maxWidth="300px" isTruncated>{row.content}</Td>
                  <Td>{formatDate(row.createdAt)}</Td>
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
