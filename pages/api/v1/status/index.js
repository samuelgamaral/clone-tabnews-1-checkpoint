function status(request, response) {
  // Retorna um status HTTP 200 (Sucesso) e um objeto JSON
  response.status(200).json({
    status: "healthy",
    updated_at: new Date().toISOString(),
  });
}

export default status;
