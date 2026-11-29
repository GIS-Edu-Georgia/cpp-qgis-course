# C++ build environment for the QGIS 4 / Qt 6 target of the book.
# Base: official QGIS image (runtime only: no headers, no compiler).
# Adds the QGIS development package from the same qgis.org repository the base image uses,
# Qt 6 development files, a compiler and CMake.
#
# Build:  docker build -t cpp-qgis-course/qgis4-dev:4.4.0 new-book/tools/qgis4-dev
# Use:    docker run --rm -v "$PWD":/work -w /work cpp-qgis-course/qgis4-dev:4.4.0 <command>
#
# Note: apt installs the newest package versions at build time. Pin libqgis-dev to the same
# version as the base image (see the ARG below) so headers and libraries match.
FROM qgis/qgis:4.4.0

ARG QGIS_DEB_VERSION=1:4.4.0+44resolute

RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
      build-essential cmake pkg-config \
      qt6-base-dev \
      "libqgis-dev=${QGIS_DEB_VERSION}" \
 && rm -rf /var/lib/apt/lists/*
