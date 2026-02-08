// @ts-nocheck
const LESSONS = [
  {
    id: "standard",
    title: "Standard Matrix of a Linear Map",
    shortBlurb: "A matrix is the coordinate record of how a linear map acts on a basis.",
    overview:
      "Fix a basis \\(\\mathcal{B}=\\{e_1,e_2\\}\\) for \\(\\mathbb{R}^2\\). For a linear map \\(T\\), its standard matrix is the unique matrix that satisfies \\(T(x)=Ax\\) for every vector.",
    notation: "\\(A=[T(e_1)\\ T(e_2)],\\quad T(x)=Ax\\)",
    theorem:
      "If \\(T:V\\to W\\) is linear and \\(\\mathcal{B}\\) is a basis of \\(V\\), then values of \\(T\\) on \\(\\mathcal{B}\\) determine \\(T\\) uniquely on all of \\(V\\).",
    defaultOperation: "applyA",
    exampleA: [
      [1, 1],
      [0, 1]
    ],
    exampleB: [
      [1, 0],
      [0, 1]
    ],
    exampleVector: [2, 1, 1],
    proofMethods: [
      {
        title: "Constructive basis proof",
        strategy: "Construct \\(T(x)\\) from basis coordinates and linearity.",
        steps: [
          {
            line: "Let \\(x\\in\\mathbb{R}^2\\) and write \\(x=x_1e_1+x_2e_2\\).",
            equation: "\\(x=x_1e_1+x_2e_2\\)",
            intuition: "Coordinates are instructions for how much of each basis direction appears in \\(x\\).",
            phase: "basis",
            caption: "Step 1: represent an arbitrary vector in the basis.",
            operation: "applyA"
          },
          {
            line: "By linearity, \\(T(x)=x_1T(e_1)+x_2T(e_2)\\).",
            equation: "\\(T(x)=x_1T(e_1)+x_2T(e_2)\\)",
            intuition: "Linearity transports linear combinations into linear combinations.",
            phase: "decompose",
            caption: "Step 2: decompose output into mapped basis components.",
            operation: "applyA"
          },
          {
            line: "Set \\(a_1=T(e_1),a_2=T(e_2)\\); define \\(A=[a_1\\ a_2]\\).",
            equation: "\\(A=[a_1\\ a_2]=[T(e_1)\\ T(e_2)]\\)",
            intuition: "Columns are the images of basis vectors.",
            phase: "map_components",
            caption: "Step 3: columns encode mapped basis vectors.",
            operation: "applyA"
          },
          {
            line: "Then \\(Ax=x_1a_1+x_2a_2=x_1T(e_1)+x_2T(e_2)=T(x)\\).",
            equation: "\\(Ax=T(x)\\)",
            intuition: "Matrix-vector multiplication is coordinate recombination in the target basis.",
            phase: "combine",
            caption: "Step 4: reconstruct the transformed vector from transformed basis pieces.",
            operation: "applyA"
          },
          {
            line: "Hence the matrix of \\(T\\) in the standard basis is exactly \\(A=[T(e_1)\\ T(e_2)]\\).",
            equation: "\\(\\operatorname{Mat}(T)=A\\)",
            intuition: "No extra information beyond basis images is needed.",
            phase: "full",
            caption: "Step 5: conclude the matrix representation of the linear map.",
            operation: "applyA"
          }
        ]
      },
      {
        title: "Uniqueness via basis agreement",
        strategy: "If two linear maps agree on a basis, they agree everywhere.",
        steps: [
          {
            line: "Let \\(S,T:V\\to W\\) be linear with \\(S(e_i)=T(e_i)\\) for each basis vector \\(e_i\\).",
            equation: "\\(S(e_i)=T(e_i)\\)",
            intuition: "Basis agreement means both maps move the coordinate axes identically.",
            phase: "basis",
            caption: "Step 1: assume basis-level agreement of two maps.",
            operation: "applyA"
          },
          {
            line: "For arbitrary \\(x=\\sum_i x_ie_i\\), linearity gives \\(S(x)=\\sum_i x_iS(e_i)\\).",
            equation: "\\(S(x)=\\sum_i x_iS(e_i)\\)",
            intuition: "Each coefficient in \\(x\\) scales the corresponding basis image under \\(S\\).",
            phase: "decompose",
            caption: "Step 2: expand S(x) in basis coordinates.",
            operation: "applyA"
          },
          {
            line: "Replace \\(S(e_i)\\) by \\(T(e_i)\\): \\(S(x)=\\sum_i x_iT(e_i)=T(x)\\).",
            equation: "\\(S(x)=T(x)\\)",
            intuition: "Matching basis outputs forces every recombination to match.",
            phase: "combine",
            caption: "Step 3: substitution shows equality on arbitrary vectors.",
            operation: "applyA"
          },
          {
            line: "Therefore \\(S=T\\) on all of \\(V\\), so basis images determine a linear map uniquely.",
            equation: "\\(S=T\\)",
            intuition: "A basis controls the entire vector space.",
            phase: "full",
            caption: "Step 4: conclude uniqueness of linear-map representation.",
            operation: "applyA"
          }
        ]
      }
    ]
  },
  {
    id: "addition",
    title: "Addition of Linear Maps",
    shortBlurb: "Matrix addition is linear-map addition evaluated on vectors.",
    overview:
      "For linear maps \\(S,T:V\\to W\\), define \\((S+T)(x)=S(x)+T(x)\\). In matrix coordinates this is exactly \\(A+B\\).",
    notation: "\\((A+B)v=Av+Bv\\)",
    theorem:
      "The set \\(\\mathcal{L}(V,W)\\) of linear maps is a vector space under pointwise addition and scalar multiplication.",
    defaultOperation: "addAB",
    exampleA: [
      [1, 0],
      [1, 1]
    ],
    exampleB: [
      [0, -1],
      [1, 0]
    ],
    exampleVector: [2, 1, 1],
    proofMethods: [
      {
        title: "Coordinate computation proof",
        strategy: "Compute both sides and match terms exactly.",
        steps: [
          {
            line: "Let \\(v=(x,y)^\\top\\). Then \\((A+B)v\\) uses entrywise addition of matrices.",
            equation: "\\((A+B)v\\)",
            intuition: "Addition happens before multiplication.",
            phase: "basis",
            caption: "Step 1: start with entrywise matrix addition.",
            operation: "addAB"
          },
          {
            line: "Expand: \\((A+B)v=(a_{11}+b_{11})x+(a_{12}+b_{12})y\\) etc. for each coordinate.",
            equation: "\\((A+B)v=\\begin{bmatrix}(a_{11}+b_{11})x+(a_{12}+b_{12})y\\\\(a_{21}+b_{21})x+(a_{22}+b_{22})y\\end{bmatrix}\\)",
            intuition: "Each output coordinate splits into an A-part and a B-part.",
            phase: "decompose",
            caption: "Step 2: expand coordinates of the sum map.",
            operation: "addAB"
          },
          {
            line: "Regroup terms: A-terms form \\(Av\\), B-terms form \\(Bv\\).",
            equation: "\\((A+B)v=Av+Bv\\)",
            intuition: "Distributivity is visible in each coordinate.",
            phase: "map_components",
            caption: "Step 3: separate A and B contributions.",
            operation: "addAB"
          },
          {
            line: "Hence matrix addition equals pointwise linear-map addition on all vectors.",
            equation: "\\(\\operatorname{Mat}(S+T)=\\operatorname{Mat}(S)+\\operatorname{Mat}(T)\\)",
            intuition: "Coordinates preserve the algebra of linear maps.",
            phase: "full",
            caption: "Step 4: conclude compatibility of matrices with linear-map addition.",
            operation: "addAB"
          }
        ]
      },
      {
        title: "Linear-map space proof",
        strategy: "Prove closure and linearity at the map level.",
        steps: [
          {
            line: "Define \\((S+T)(x)=S(x)+T(x)\\) for linear maps \\(S,T\\).",
            equation: "\\((S+T):V\\to W\\)",
            intuition: "Add outputs at the same input.",
            phase: "basis",
            caption: "Step 1: define addition in \\(\\mathcal{L}(V,W)\\).",
            operation: "addAB"
          },
          {
            line: "Check linearity: \\((S+T)(\\alpha u+\\beta w)=S(\\alpha u+\\beta w)+T(\\alpha u+\\beta w)\\).",
            equation: "\\((S+T)(\\alpha u+\\beta w)\\)",
            intuition: "Expand both maps in parallel.",
            phase: "decompose",
            caption: "Step 2: test linearity on a generic combination.",
            operation: "addAB"
          },
          {
            line: "Using linearity of \\(S,T\\): \\((S+T)(\\alpha u+\\beta w)=\\alpha(S+T)u+\\beta(S+T)w\\).",
            equation: "\\((S+T)\\text{ is linear}\\)",
            intuition: "The coefficients factor out exactly as required.",
            phase: "combine",
            caption: "Step 3: verify linearity of the sum map.",
            operation: "addAB"
          },
          {
            line: "Therefore \\(\\mathcal{L}(V,W)\\) is closed under addition, represented by matrix addition.",
            equation: "\\(\\mathcal{L}(V,W)\\text{ is a vector space (under +, scalar mult.)}\\)",
            intuition: "Linear maps themselves form a linear space.",
            phase: "full",
            caption: "Step 4: conclude the structural theorem.",
            operation: "addAB"
          }
        ]
      }
    ]
  },
  {
    id: "multiplication",
    title: "Composition of Linear Maps",
    shortBlurb: "Matrix multiplication is composition, so order reflects function order.",
    overview:
      "If \\(S,T\\) are linear, then \\(S\\circ T\\) is linear and \\(\\operatorname{Mat}(S\\circ T)=\\operatorname{Mat}(S)\\operatorname{Mat}(T)\\).",
    notation: "\\((AB)v=A(Bv)\\)",
    theorem:
      "Matrix multiplication is associative because function composition is associative.",
    defaultOperation: "multiplyAB",
    exampleA: [
      [1, 1],
      [0, 1]
    ],
    exampleB: [
      [0, -1],
      [1, 0]
    ],
    exampleVector: [2, 1, 1],
    proofMethods: [
      {
        title: "Composition theorem proof (rigorous)",
        strategy: "Prove equality of linear maps by evaluating both sides on arbitrary vectors.",
        steps: [
          {
            line: "Fix linear maps \\(S,T:V\\to V\\) and choose a basis of \\(V\\). Let \\(A=\\operatorname{Mat}(S)\\), \\(B=\\operatorname{Mat}(T)\\).",
            equation: "\\(S(v)=Av,\\;T(v)=Bv\\;\\forall v\\in V\\)",
            intuition:
              "This step pins down notation in a fully formal way: each matrix is not a standalone object, but the coordinate representation of a linear transformation with respect to a fixed basis.",
            phase: "basis",
            caption: "Step 1: name the linear maps and their matrices.",
            operation: "multiplyAB"
          },
          {
            line: "Take arbitrary \\(v\\in V\\). By definition of \\(B\\), the coordinate vector of \\(T(v)\\) is \\(Bv\\).",
            equation: "\\([T(v)]_{\\mathcal B}=B[v]_{\\mathcal B}\\)",
            intuition:
              "Because composition is evaluated right-to-left, this is the first computational stage. We are not yet multiplying matrices; we are evaluating the rightmost map.",
            phase: "decompose",
            caption: "Step 2: run the first map in the composition.",
            operation: "multiplyAB"
          },
          {
            line: "Apply \\(S\\) to that output: \\([S(T(v))]_{\\mathcal B}=A([T(v)]_{\\mathcal B})=A(B[v]_{\\mathcal B})=(AB)[v]_{\\mathcal B}.\\)",
            equation: "\\([S\\circ T(v)]_{\\mathcal B}=(AB)[v]_{\\mathcal B}\\)",
            intuition:
              "This is the core algebraic step: the second linear map acts on the intermediate coordinates, so matrix multiplication appears naturally as a composition operator.",
            phase: "map_components",
            caption: "Step 3: complete composition as sequential action.",
            operation: "multiplyAB"
          },
          {
            line: "Since the identity above holds for every \\(v\\in V\\), the two linear maps have identical coordinates on all vectors, hence \\(\\operatorname{Mat}(S\\circ T)=AB\\).",
            equation: "\\(\\operatorname{Mat}(S\\circ T)=AB\\)",
            intuition:
              "Equality on arbitrary vectors is the rigorous criterion for equality of linear maps. This is why order is forced: first act by \\(T\\), then by \\(S\\).",
            phase: "combine",
            caption: "Step 4: identify matrix multiplication with composition.",
            operation: "multiplyAB"
          },
          {
            line: "For any compatible \\(A,B,C\\), both \\((AB)C\\) and \\(A(BC)\\) represent the same composite map \\(S\\circ T\\circ U\\), so \\(((AB)C)v=(A(BC))v\\) for all \\(v\\), hence \\((AB)C=A(BC)\\).",
            equation: "\\((AB)C=A(BC)\\)",
            intuition:
              "Associativity is inherited from composition of functions. Matrix algebra here is a faithful coordinate shadow of linear-map composition, not an independent coincidence.",
            phase: "full",
            caption: "Step 5: conclude associativity via action on arbitrary vectors.",
            operation: "multiplyAB"
          }
        ]
      },
      {
        title: "Column-action proof (basis-level)",
        strategy: "Use basis vectors and column definitions to derive the product formula column-by-column.",
        steps: [
          {
            line: "Let \\(e_j\\) denote the \\(j\\)-th standard basis vector. By definition of columns, the \\(j\\)-th column of \\(B\\) is \\(Be_j\\).",
            equation: "\\(b_j=B e_j\\)",
            intuition:
              "This is the structural bridge between matrices and linear maps: columns are exactly images of basis vectors, so column computations are basis-map computations.",
            phase: "basis",
            caption: "Step 1: interpret columns as images of basis vectors.",
            operation: "multiplyAB"
          },
          {
            line: "Apply \\(A\\) to that column: \\(Ab_j=A(Be_j)=(AB)e_j\\), where the last equality is the definition of product action on basis vectors.",
            equation: "\\((AB)e_j=A(B e_j)\\)",
            intuition:
              "Each basis direction is first moved by \\(T\\), then moved again by \\(S\\). Column \\(j\\) of \\(AB\\) therefore records the composed image of \\(e_j\\).",
            phase: "map_components",
            caption: "Step 2: apply the second map to each basis image.",
            operation: "multiplyAB"
          },
          {
            line: "Hence for each \\(j\\), the \\(j\\)-th column of \\(AB\\) is \\(Ab_j\\). Since this holds for every basis index, all columns are determined.",
            equation: "\\(AB=[Ab_1\\ Ab_2]\\)",
            intuition:
              "This gives a constructive computational rule: multiply by applying the left map to each column (basis image) of the right matrix.",
            phase: "combine",
            caption: "Step 3: identify every column of the product.",
            operation: "multiplyAB"
          },
          {
            line: "Therefore matrix multiplication is exactly the coordinate-level encoding of composition of linear maps, derived directly from basis action.",
            equation: "\\(\\operatorname{Mat}(S\\circ T)=\\operatorname{Mat}(S)\\operatorname{Mat}(T)\\)",
            intuition:
              "The column perspective and the arbitrary-vector perspective are equivalent proofs of the same theorem: matrices represent linear maps, and products represent composition.",
            phase: "full",
            caption: "Step 4: complete the equivalence of columns and composition.",
            operation: "multiplyAB"
          }
        ]
      }
    ]
  },
  {
    id: "inverse",
    title: "Invertibility of Linear Maps",
    shortBlurb: "Invertible matrices are exactly coordinate forms of bijective linear maps.",
    overview:
      "For \\(T:V\\to V\\), invertibility means there exists linear \\(T^{-1}\\) with \\(T^{-1}\\circ T=I=T\\circ T^{-1}\\).",
    notation: "\\(A\\text{ invertible }\\Longleftrightarrow \\det(A)\\neq 0\\; (2\\times2)\\)",
    theorem: "For finite-dimensional spaces, \\(T\\) is invertible iff \\(\\ker(T)=\\{0\\}\\) iff \\(\\operatorname{Im}(T)=V\\).",
    defaultOperation: "applyA",
    exampleA: [
      [2, 1],
      [1, 1]
    ],
    exampleB: [
      [1, 0],
      [0, 1]
    ],
    exampleVector: [1, 2, 1],
    proofMethods: [
      {
        title: "Kernel-image criterion proof",
        strategy: "Use finite-dimensional linear-map equivalences.",
        steps: [
          {
            line: "Assume \\(T:V\\to V\\) linear with \\(\\dim V<\\infty\\).",
            equation: "\\(\\dim V=n\\)",
            intuition: "Finite-dimensional setting gives rank-nullity control.",
            phase: "basis",
            caption: "Step 1: set finite-dimensional framework.",
            operation: "applyA"
          },
          {
            line: "If \\(T\\) invertible, then \\(T(x)=0\\Rightarrow x=T^{-1}(0)=0\\), so \\(\\ker T=\\{0\\}\\).",
            equation: "\\(T\\text{ invertible }\\Rightarrow \\ker T=\\{0\\}\\)",
            intuition: "Reversible maps cannot collapse nonzero vectors.",
            phase: "decompose",
            caption: "Step 2: invertibility forces trivial kernel.",
            operation: "applyA"
          },
          {
            line: "If \\(\\ker T=\\{0\\}\\), rank-nullity gives \\(\\operatorname{rank}T=n\\), hence \\(\\operatorname{Im}T=V\\).",
            equation: "\\(\\dim\\ker T+\\dim\\operatorname{Im}T=n\\)",
            intuition: "No lost dimension means full-dimensional image.",
            phase: "map_components",
            caption: "Step 3: use rank-nullity to get surjectivity.",
            operation: "applyA"
          },
          {
            line: "Injective and surjective are equivalent on \\(V\\to V\\), so \\(T\\) is bijective and thus invertible.",
            equation: "\\(\\ker T=\\{0\\}\\Longleftrightarrow T\\text{ invertible}\\)",
            intuition: "In finite equal dimensions, one-to-one already means onto.",
            phase: "combine",
            caption: "Step 4: conclude equivalence with invertibility.",
            operation: "applyA"
          },
          {
            line: "In coordinates, this is exactly \\(A\\) invertible iff \\(\\det A\\neq0\\) (for \\(2\\times2\\)).",
            equation: "\\(A^{-1}=\\frac{1}{\\det A}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\)",
            intuition: "Determinant measures whether area collapses.",
            phase: "full",
            caption: "Step 5: translate invertibility criterion to matrices.",
            operation: "applyA"
          }
        ]
      },
      {
        title: "Determinant criterion proof (2x2)",
        strategy: "Verify explicit inverse formula and failure case.",
        steps: [
          {
            line: "For \\(A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\), candidate inverse is \\(\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\).",
            equation: "\\(A^{-1}_{cand}=\\frac{1}{\\det A}\\operatorname{adj}(A)\\)",
            intuition: "Adjugate swaps/scales entries to cancel cross-terms.",
            phase: "basis",
            caption: "Step 1: write the algebraic candidate inverse.",
            operation: "applyA"
          },
          {
            line: "If \\(\\det A\\neq0\\), scalar \\(1/\\det A\\) exists and multiplication gives identity.",
            equation: "\\(A^{-1}_{cand}A=AA^{-1}_{cand}=I\\)",
            intuition: "All off-diagonal terms cancel exactly.",
            phase: "combine",
            caption: "Step 2: verify inverse when determinant is nonzero.",
            operation: "applyA"
          },
          {
            line: "If \\(\\det A=0\\), columns are dependent, so image is a line/point and map is not bijective.",
            equation: "\\(\\det A=0\\Rightarrow \\operatorname{rank}A<2\\)",
            intuition: "Geometrically the plane is flattened.",
            phase: "full",
            caption: "Step 3: determinant zero implies non-invertibility.",
            operation: "applyA"
          }
        ]
      }
    ]
  },
  {
    id: "determinant",
    title: "Determinant as Linear-Map Invariant",
    shortBlurb: "Determinant records signed area scaling of a linear map.",
    overview:
      "For \\(T_A(x)=Ax\\) on \\(\\mathbb{R}^2\\), \\(\\det(A)\\) gives oriented area scale and orientation behavior.",
    notation: "\\(\\det(AB)=\\det(A)\\det(B)\\)",
    theorem:
      "Determinant is the unique alternating bilinear area form normalized by \\(\\det(I)=1\\), and it is multiplicative under composition.",
    defaultOperation: "multiplyAB",
    exampleA: [
      [2, 1],
      [1, 1]
    ],
    exampleB: [
      [1, -1],
      [1, 0]
    ],
    exampleVector: [2, 1, 1],
    proofMethods: [
      {
        title: "Geometric multiplicativity proof",
        strategy: "Track oriented area through successive linear maps.",
        steps: [
          {
            line: "Let \\(P\\subset\\mathbb{R}^2\\) be measurable. Under \\(B\\), area scales by \\(\\lvert\\det B\\rvert\\).",
            equation: "\\(\\operatorname{Area}(B(P))=\\lvert\\det B\\rvert\\operatorname{Area}(P)\\)",
            intuition: "Determinant is area scale of basis parallelograms, hence all regions by linearity.",
            phase: "basis",
            caption: "Step 1: apply the first linear map and area scale.",
            operation: "multiplyAB"
          },
          {
            line: "Apply \\(A\\): \\(\\operatorname{Area}(A(B(P)))=\\lvert\\det A\\rvert\\operatorname{Area}(B(P))\\).",
            equation: "\\(\\operatorname{Area}(AB(P))=\\lvert\\det A\\rvert\\lvert\\det B\\rvert\\operatorname{Area}(P)\\)",
            intuition: "Successive linear maps multiply scale factors.",
            phase: "map_components",
            caption: "Step 2: compose area scales through A after B.",
            operation: "multiplyAB"
          },
          {
            line: "Therefore \\(\\lvert\\det(AB)\\rvert=\\lvert\\det A\\rvert\\lvert\\det B\\rvert\\); orientation sign gives full identity.",
            equation: "\\(\\det(AB)=\\det(A)\\det(B)\\)",
            intuition: "Magnitude tracks area, sign tracks orientation.",
            phase: "combine",
            caption: "Step 3: conclude multiplicativity including orientation.",
            operation: "multiplyAB"
          },
          {
            line: "So determinant is composition-compatible at the level of linear maps.",
            equation: "\\(\\det(T_S\\circ T_T)=\\det(T_S)\\det(T_T)\\)",
            intuition: "It is a true invariant of map composition.",
            phase: "full",
            caption: "Step 4: express multiplicativity in map notation.",
            operation: "multiplyAB"
          }
        ]
      },
      {
        title: "Alternating-bilinear proof sketch",
        strategy: "Use characterization of determinant from multilinear algebra.",
        steps: [
          {
            line: "Define \\(\\det(u,v)\\) as the unique alternating bilinear form with \\(\\det(e_1,e_2)=1\\).",
            equation: "\\(\\det:V\\times V\\to\\mathbb{R}\\)",
            intuition: "Area form is determined by bilinearity, alternation, and normalization.",
            phase: "basis",
            caption: "Step 1: state determinant characterization.",
            operation: "applyA"
          },
          {
            line: "For linear \\(T\\), map \\((u,v)\\mapsto\\det(Tu,Tv)\\) is also alternating bilinear.",
            equation: "\\(\\det(Tu,Tv)=c_T\\det(u,v)\\)",
            intuition: "Any such form must be scalar multiple of determinant.",
            phase: "map_components",
            caption: "Step 2: compare transformed area form.",
            operation: "applyA"
          },
          {
            line: "Evaluate at basis: \\(c_T=\\det(Te_1,Te_2)=\\det(T)\\).",
            equation: "\\(\\det(Tu,Tv)=\\det(T)\\det(u,v)\\)",
            intuition: "The scalar multiple is exactly determinant of T.",
            phase: "combine",
            caption: "Step 3: identify the scale factor using basis vectors.",
            operation: "applyA"
          },
          {
            line: "Set \\(T=AB\\) and use twice: \\(\\det(AB)=\\det(A)\\det(B)\\).",
            equation: "\\(\\det(AB)=\\det(A)\\det(B)\\)",
            intuition: "Composition law follows directly from the determinant action law.",
            phase: "full",
            caption: "Step 4: obtain multiplicativity as a corollary.",
            operation: "multiplyAB"
          }
        ]
      }
    ]
  },
  {
    id: "rowColumnSpace",
    title: "Row Space and Column Space",
    shortBlurb: "Row/column spaces are geometric images of the linear map and its transpose.",
    overview:
      "For \\(A\\in\\mathbb{F}^{m\\times n}\\), the column space is \\(\\operatorname{Col}(A)=\\operatorname{Im}(T_A)\\subseteq\\mathbb{F}^m\\), while the row space is \\(\\operatorname{Col}(A^\\top)\\subseteq\\mathbb{F}^n\\).",
    notation:
      "\\(\\operatorname{Col}(A)=\\operatorname{span}\\{a_1,\\dots,a_n\\},\\quad \\operatorname{Row}(A)=\\operatorname{span}\\{r_1,\\dots,r_m\\}\\)",
    theorem:
      "\\(\\dim\\operatorname{Row}(A)=\\dim\\operatorname{Col}(A)=\\operatorname{rank}(A)\\), and pivot columns of \\(A\\) form a basis of \\(\\operatorname{Col}(A)\\).",
    defaultOperation: "applyA",
    exampleA: [
      [1, 2, 0],
      [0, 1, 1],
      [1, 3, 1]
    ],
    exampleB: [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1]
    ],
    exampleVector: [2, -1, 1],
    proofMethods: [
      {
        title: "Column-space basis proof",
        strategy: "Use map action on coordinates and pivot-column argument from row reduction.",
        steps: [
          {
            line: "Write \\(A=[a_1\\ \\cdots\\ a_n]\\). For any \\(x=(x_1,\\dots,x_n)^\\top\\), \\(Ax=\\sum_{j=1}^n x_j a_j\\).",
            equation: "\\(Ax\\in\\operatorname{span}\\{a_1,\\dots,a_n\\}\\)",
            intuition: "Every output is a linear combination of columns, so columns generate the image.",
            phase: "basis",
            caption: "Step 1: identify column space from map action.",
            operation: "applyA"
          },
          {
            line: "Hence \\(\\operatorname{Im}(T_A)\\subseteq\\operatorname{span}\\{a_1,\\dots,a_n\\}\\). Conversely each column equals \\(Ae_j\\), so every generator is in the image.",
            equation: "\\(\\operatorname{Col}(A)=\\operatorname{Im}(T_A)\\)",
            intuition: "Both containments are explicit: outputs are column combinations, and each column is itself an output.",
            phase: "decompose",
            caption: "Step 2: prove equality of image and column space.",
            operation: "applyA"
          },
          {
            line: "Let \\(R\\) be row-reduced echelon form of \\(A\\). Elementary row operations preserve linear relations among columns.",
            equation: "\\(E_k\\cdots E_1A=R\\)",
            intuition: "Row reduction changes coordinates in codomain, but not dependence structure among columns.",
            phase: "map_components",
            caption: "Step 3: move to RREF while tracking dependencies.",
            operation: "applyA"
          },
          {
            line: "Pivot columns of \\(R\\) are linearly independent and span \\(\\operatorname{Col}(R)\\). The corresponding original pivot columns of \\(A\\) are independent and span \\(\\operatorname{Col}(A)\\).",
            equation:
              "\\(\\{a_{j_1},\\dots,a_{j_r}\\}\\text{ is a basis of }\\operatorname{Col}(A),\\;r=\\operatorname{rank}(A)\\)",
            intuition: "Pivot indices tell exactly which original columns survive as independent generators.",
            phase: "combine",
            caption: "Step 4: extract a concrete basis from pivot columns.",
            operation: "applyA"
          },
          {
            line: "Applying the same argument to \\(A^\\top\\) gives \\(\\dim\\operatorname{Row}(A)=\\operatorname{rank}(A)=\\dim\\operatorname{Col}(A)\\).",
            equation: "\\(\\dim\\operatorname{Row}(A)=\\dim\\operatorname{Col}(A)\\)",
            intuition: "Row space is column space of the transpose, so one theorem yields both dimensions.",
            phase: "full",
            caption: "Step 5: conclude row-space/column-space dimension equality.",
            operation: "applyA"
          }
        ]
      },
      {
        title: "Transpose-duality proof",
        strategy: "View row space as the image of the dual map represented by \\(A^\\top\\).",
        steps: [
          {
            line: "Define \\(T_A:\\mathbb{F}^n\\to\\mathbb{F}^m\\), \\(T_A(x)=Ax\\). Then \\(\\operatorname{Col}(A)=\\operatorname{Im}(T_A)\\).",
            equation: "\\(\\operatorname{Col}(A)=\\operatorname{Im}(T_A)\\)",
            intuition: "Column space is exactly where the linear map sends vectors.",
            phase: "basis",
            caption: "Step 1: encode column space as map image.",
            operation: "applyA"
          },
          {
            line: "The transpose matrix represents the adjoint map in standard coordinates, so \\(\\operatorname{Row}(A)=\\operatorname{Col}(A^\\top)=\\operatorname{Im}(T_{A^\\top})\\).",
            equation: "\\(\\operatorname{Row}(A)=\\operatorname{Im}(T_{A^\\top})\\)",
            intuition: "Rows become columns after transposition, linking both spaces by one construction.",
            phase: "decompose",
            caption: "Step 2: convert row space into a column-space statement.",
            operation: "applyA"
          },
          {
            line: "Rank is invariant under transpose: \\(\\operatorname{rank}(A)=\\operatorname{rank}(A^\\top)\\).",
            equation: "\\(\\dim\\operatorname{Im}(T_A)=\\dim\\operatorname{Im}(T_{A^\\top})\\)",
            intuition: "Both maps have equal number of pivot directions.",
            phase: "combine",
            caption: "Step 3: apply rank-transpose invariance.",
            operation: "applyA"
          },
          {
            line: "Therefore \\(\\dim\\operatorname{Col}(A)=\\dim\\operatorname{Row}(A)\\), each equal to \\(\\operatorname{rank}(A)\\).",
            equation: "\\(\\dim\\operatorname{Col}(A)=\\dim\\operatorname{Row}(A)=\\operatorname{rank}(A)\\)",
            intuition: "Row and column viewpoints measure the same intrinsic size of the map.",
            phase: "full",
            caption: "Step 4: finish the duality theorem.",
            operation: "applyA"
          }
        ]
      }
    ]
  },
  {
    id: "injectiveSurjective",
    title: "Injective, Surjective, and Bijective Maps",
    shortBlurb: "For square finite-dimensional maps, injective and surjective are equivalent rank conditions.",
    overview:
      "For \\(T_A:\\mathbb{F}^n\\to\\mathbb{F}^n\\), injective means trivial kernel, surjective means full image, and bijective means both.",
    notation:
      "\\(\\ker(T_A)=\\{0\\}\\Longleftrightarrow \\operatorname{rank}(A)=n\\Longleftrightarrow \\operatorname{Im}(T_A)=\\mathbb{F}^n\\)",
    theorem:
      "For linear maps on finite-dimensional spaces of equal dimension, the following are equivalent: injective, surjective, bijective, invertible matrix, and nonzero determinant.",
    defaultOperation: "applyA",
    exampleA: [
      [2, 1, 0],
      [0, 1, 1],
      [1, 0, 1]
    ],
    exampleB: [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1]
    ],
    exampleVector: [1, 2, -1],
    proofMethods: [
      {
        title: "Rank-nullity equivalence proof",
        strategy: "Use rank-nullity and dimension equality on \\(V\\to V\\).",
        steps: [
          {
            line: "Let \\(T:V\\to V\\) be linear with \\(\\dim V=n<\\infty\\). Rank-nullity gives \\(\\dim\\ker T+\\dim\\operatorname{Im}T=n\\).",
            equation: "\\(\\dim\\ker T+\\dim\\operatorname{Im}T=n\\)",
            intuition: "Kernel plus image dimensions account for all degrees of freedom in the domain.",
            phase: "basis",
            caption: "Step 1: start with rank-nullity identity.",
            operation: "applyA"
          },
          {
            line: "If \\(T\\) is injective, then \\(\\ker T=\\{0\\}\\), so \\(\\dim\\operatorname{Im}T=n\\), hence \\(\\operatorname{Im}T=V\\) and \\(T\\) is surjective.",
            equation: "\\(T\\text{ injective }\\Rightarrow T\\text{ surjective}\\)",
            intuition: "No collapse in the kernel forces full-dimensional image in equal dimensions.",
            phase: "decompose",
            caption: "Step 2: prove injective implies surjective.",
            operation: "applyA"
          },
          {
            line: "If \\(T\\) is surjective, then \\(\\dim\\operatorname{Im}T=n\\), so \\(\\dim\\ker T=0\\), hence \\(\\ker T=\\{0\\}\\) and \\(T\\) is injective.",
            equation: "\\(T\\text{ surjective }\\Rightarrow T\\text{ injective}\\)",
            intuition: "Full image leaves zero dimension for kernel.",
            phase: "map_components",
            caption: "Step 3: prove surjective implies injective.",
            operation: "applyA"
          },
          {
            line: "Thus injective \\(\\Leftrightarrow\\) surjective, and either condition implies bijective. For linear maps, bijective \\(\\Leftrightarrow\\) invertible.",
            equation: "\\(T\\text{ injective }\\Leftrightarrow T\\text{ surjective }\\Leftrightarrow T\\text{ bijective}\\)",
            intuition: "Equal finite dimensions collapse all three notions into one condition.",
            phase: "combine",
            caption: "Step 4: consolidate equivalences at map level.",
            operation: "applyA"
          },
          {
            line: "In coordinates, \\(T=T_A\\): bijectivity is equivalent to \\(A\\) invertible, equivalently \\(\\operatorname{rank}(A)=n\\), equivalently \\(\\det(A)\\neq0\\).",
            equation: "\\(A\\text{ invertible }\\Leftrightarrow \\det(A)\\neq0\\)",
            intuition: "Matrix tests are coordinate expressions of map-theoretic properties.",
            phase: "full",
            caption: "Step 5: translate to matrix criteria.",
            operation: "applyA"
          }
        ]
      },
      {
        title: "Constructive inverse proof",
        strategy: "Build an inverse from basis images when map is bijective.",
        steps: [
          {
            line: "Assume \\(T:V\\to V\\) bijective. For each basis vector \\(e_i\\), pick unique \\(u_i\\in V\\) with \\(T(u_i)=e_i\\).",
            equation: "\\(T(u_i)=e_i\\;\\forall i\\)",
            intuition: "Surjectivity gives existence of preimages; injectivity gives uniqueness.",
            phase: "basis",
            caption: "Step 1: choose preimages of basis vectors.",
            operation: "applyA"
          },
          {
            line: "Define \\(S:V\\to V\\) by \\(S(e_i)=u_i\\) and extend linearly. This is well-defined because values are fixed on a basis.",
            equation: "\\(S\\text{ linear},\\;S(e_i)=u_i\\)",
            intuition: "Linear maps are determined by basis values, so this defines a unique candidate inverse.",
            phase: "decompose",
            caption: "Step 2: construct a linear candidate inverse.",
            operation: "applyA"
          },
          {
            line: "For each \\(i\\), \\((T\\circ S)(e_i)=T(u_i)=e_i\\). Hence \\(T\\circ S=I_V\\) by basis agreement.",
            equation: "\\(T\\circ S=I_V\\)",
            intuition: "Equality on basis vectors implies equality of linear maps.",
            phase: "map_components",
            caption: "Step 3: verify one-sided inverse relation.",
            operation: "applyA"
          },
          {
            line: "Similarly, \\((S\\circ T)(u_i)=S(e_i)=u_i\\), and \\(\\{u_i\\}\\) is a basis (image of basis under bijection), so \\(S\\circ T=I_V\\).",
            equation: "\\(S\\circ T=I_V\\)",
            intuition: "The same argument on the transported basis gives the other side.",
            phase: "combine",
            caption: "Step 4: complete two-sided inverse verification.",
            operation: "applyA"
          },
          {
            line: "Therefore \\(S=T^{-1}\\), so bijectivity implies invertibility constructively.",
            equation: "\\(T^{-1}=S\\)",
            intuition: "This proof does not just assert existence; it explicitly builds the inverse map.",
            phase: "full",
            caption: "Step 5: conclude constructive inverse existence.",
            operation: "applyA"
          }
        ]
      }
    ]
  }
];

const OPERATION_HINTS = {
  applyA: "Apply the linear map \\(T_A(v)=Av\\).",
  applyB: "Apply the linear map \\(T_B(v)=Bv\\).",
  addAB: "Apply map addition: \\((T_A+T_B)(v)=(A+B)v\\).",
  multiplyAB: "Composition order: \\(T_A\\circ T_B\\), so \\((AB)v=A(Bv)\\).",
  multiplyBA: "Composition order: \\(T_B\\circ T_A\\), so \\((BA)v=B(Av)\\)."
};

const STEP_SCENE_CAPTION = {
  basis: "Animation focus: choose basis vectors and map directions.",
  decompose: "Animation focus: decompose vectors into basis components.",
  map_components: "Animation focus: map each basis component through the linear map.",
  combine: "Animation focus: recombine mapped components to get T(v).",
  full: "Animation focus: full linear-map action on the space and vector."
};

const SCENE_COLORS = {
  bgTop: "#fcfbf7",
  bgBottom: "#efece4",
  glow: "rgba(245, 158, 11, 0.14)",
  gridBase: "#a8a39a",
  gridTransformed: "#7e987f",
  axisBase: "#6e6961",
  axisTransformed: "#157f3e",
  basis1: "#d97706",
  basis2: "#15803d",
  source: "#f59e0b",
  transformed: "#15803d",
  components: "#8a5a0a",
  overlayBg: "rgba(255, 255, 255, 0.9)",
  overlayStroke: "rgba(0, 0, 0, 0.22)",
  overlayInk: "#212121"
};

function byId(id) {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error("Missing DOM element: " + id);
  }
  return element;
}

const elements = {
  tabStudio: byId("tabStudio"),
  tabNotationLab: byId("tabNotationLab"),
  studioTab: byId("studioTab"),
  notationLabTab: byId("notationLabTab"),
  appError: byId("appError"),
  sceneCaption: byId("sceneCaption"),
  lessonSelect: byId("lessonSelect"),
  lessonShortBlurb: byId("lessonShortBlurb"),
  visualMode: byId("visualMode"),
  operationSelect: byId("operationSelect"),
  operationHint: byId("operationHint"),
  randomizeAB: byId("randomizeAB"),
  notationPanel: byId("notationPanel"),
  resultPanel: byId("resultPanel"),
  calcPanel: byId("calcPanel"),
  lessonOverview: byId("lessonOverview"),
  lessonNotation: byId("lessonNotation"),
  lessonTheorem: byId("lessonTheorem"),
  proofSelect: byId("proofSelect"),
  proofStrategy: byId("proofStrategy"),
  proofPrev: byId("proofPrev"),
  proofNext: byId("proofNext"),
  openIntuition: byId("openIntuition"),
  expandProof: byId("expandProof"),
  currentEquation: byId("currentEquation"),
  proofViewport: byId("proofViewport"),
  matrixCanvas: byId("matrixCanvas"),
  progressSlider: byId("progressSlider"),
  playAnimation: byId("playAnimation"),
  resetAnimation: byId("resetAnimation"),
  intuitionModal: byId("intuitionModal"),
  intuitionBody: byId("intuitionBody"),
  closeIntuition: byId("closeIntuition"),
  fullProofModal: byId("fullProofModal"),
  fullProofViewport: byId("fullProofViewport"),
  closeFullProof: byId("closeFullProof"),
  labDimension: byId("labDimension"),
  labConcept: byId("labConcept"),
  labRandomize: byId("labRandomize"),
  labPrev: byId("labPrev"),
  labNext: byId("labNext"),
  labReset: byId("labReset"),
  labStepCounter: byId("labStepCounter"),
  labEquation: byId("labEquation"),
  labWhat: byId("labWhat"),
  labWhy: byId("labWhy"),
  labMatrixHost: byId("labMatrixHost"),
  labVectorHost: byId("labVectorHost")
};

const NUMBER_IDS = [
  "a11",
  "a12",
  "a13",
  "a21",
  "a22",
  "a23",
  "a31",
  "a32",
  "a33",
  "b11",
  "b12",
  "b13",
  "b21",
  "b22",
  "b23",
  "b31",
  "b32",
  "b33",
  "vx",
  "vy",
  "vz"
];
const numberInputs = {};
for (const id of NUMBER_IDS) {
  numberInputs[id] = byId(id);
}

const ctx = elements.matrixCanvas.getContext("2d");
if (!ctx) {
  throw new Error("Canvas 2D context unavailable.");
}

const canvasState = {
  width: 0,
  height: 0,
  ratio: 1,
  range: 6,
  scale2d: 1,
  scale3d: 1
};

let activeLesson = LESSONS[0];
let proofMethodIndex = 0;
let proofStepIndex = 0;
let activePhase = "full";
let visualMode = "2d";
let progress = clamp(Number(elements.progressSlider.value), 0, 1);
let animationHandle = 0;
let lastComputation = null;
let mathRenderQueued = false;
let manualScenePreview = false;
let gridIntroAlpha = 1;
let gridIntroHandle = 0;
const camera3D = {
  yaw: 0.86,
  pitch: -0.55,
  distance: 8.5,
  isDragging: false,
  pointerId: null,
  lastX: 0,
  lastY: 0
};

let activeTab = "studio";
const labState = {
  n: clamp(Number(elements.labDimension.value) || 3, 2, 6),
  concept: elements.labConcept.value || "column-image",
  matrix: [],
  stepIndex: 0,
  steps: []
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function identity2() {
  return [
    [1, 0],
    [0, 1]
  ];
}

function identity3() {
  return [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ];
}

function add2(a, b) {
  return [a[0] + b[0], a[1] + b[1]];
}

function scale2(v, s) {
  return [v[0] * s, v[1] * s];
}

function add3(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function scale3(v, s) {
  return [v[0] * s, v[1] * s, v[2] * s];
}

function readNumber(id, fallback) {
  const parsed = Number(numberInputs[id].value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function readMatrix2(prefix) {
  return [
    [readNumber(prefix + "11", prefix === "a" ? 1 : 0), readNumber(prefix + "12", 0)],
    [readNumber(prefix + "21", 0), readNumber(prefix + "22", prefix === "a" ? 1 : 0)]
  ];
}

function readMatrix3(prefix) {
  return [
    [
      readNumber(prefix + "11", prefix === "a" ? 1 : 0),
      readNumber(prefix + "12", 0),
      readNumber(prefix + "13", 0)
    ],
    [
      readNumber(prefix + "21", 0),
      readNumber(prefix + "22", prefix === "a" ? 1 : 0),
      readNumber(prefix + "23", 0)
    ],
    [
      readNumber(prefix + "31", 0),
      readNumber(prefix + "32", 0),
      readNumber(prefix + "33", 1)
    ]
  ];
}

function topLeft2(matrix3) {
  return [
    [matrix3[0][0], matrix3[0][1]],
    [matrix3[1][0], matrix3[1][1]]
  ];
}

function readVector() {
  return [readNumber("vx", 1), readNumber("vy", 1), readNumber("vz", 1)];
}

function setMatrix(prefix, matrix) {
  const default3 = identity3();
  const m = Array.isArray(matrix) && matrix.length >= 3 ? matrix : lift2to3(matrix);
  numberInputs[prefix + "11"].value = String(m[0][0] ?? default3[0][0]);
  numberInputs[prefix + "12"].value = String(m[0][1] ?? default3[0][1]);
  numberInputs[prefix + "13"].value = String(m[0][2] ?? default3[0][2]);
  numberInputs[prefix + "21"].value = String(m[1][0] ?? default3[1][0]);
  numberInputs[prefix + "22"].value = String(m[1][1] ?? default3[1][1]);
  numberInputs[prefix + "23"].value = String(m[1][2] ?? default3[1][2]);
  numberInputs[prefix + "31"].value = String(m[2][0] ?? default3[2][0]);
  numberInputs[prefix + "32"].value = String(m[2][1] ?? default3[2][1]);
  numberInputs[prefix + "33"].value = String(m[2][2] ?? default3[2][2]);
}

function setVector(vector) {
  numberInputs.vx.value = String(vector[0]);
  numberInputs.vy.value = String(vector[1]);
  numberInputs.vz.value = String(vector[2] ?? 1);
}

function addMatrices2(A, B) {
  return [
    [A[0][0] + B[0][0], A[0][1] + B[0][1]],
    [A[1][0] + B[1][0], A[1][1] + B[1][1]]
  ];
}

function addMatrices3(A, B) {
  return [
    [A[0][0] + B[0][0], A[0][1] + B[0][1], A[0][2] + B[0][2]],
    [A[1][0] + B[1][0], A[1][1] + B[1][1], A[1][2] + B[1][2]],
    [A[2][0] + B[2][0], A[2][1] + B[2][1], A[2][2] + B[2][2]]
  ];
}

function multiplyMatrices2(A, B) {
  return [
    [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
    [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]
  ];
}

function multiplyMatrices3(A, B) {
  return [
    [
      A[0][0] * B[0][0] + A[0][1] * B[1][0] + A[0][2] * B[2][0],
      A[0][0] * B[0][1] + A[0][1] * B[1][1] + A[0][2] * B[2][1],
      A[0][0] * B[0][2] + A[0][1] * B[1][2] + A[0][2] * B[2][2]
    ],
    [
      A[1][0] * B[0][0] + A[1][1] * B[1][0] + A[1][2] * B[2][0],
      A[1][0] * B[0][1] + A[1][1] * B[1][1] + A[1][2] * B[2][1],
      A[1][0] * B[0][2] + A[1][1] * B[1][2] + A[1][2] * B[2][2]
    ],
    [
      A[2][0] * B[0][0] + A[2][1] * B[1][0] + A[2][2] * B[2][0],
      A[2][0] * B[0][1] + A[2][1] * B[1][1] + A[2][2] * B[2][1],
      A[2][0] * B[0][2] + A[2][1] * B[1][2] + A[2][2] * B[2][2]
    ]
  ];
}

function multiplyMatrixVector2(M, v) {
  return [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]];
}

function determinant2(M) {
  return M[0][0] * M[1][1] - M[0][1] * M[1][0];
}

function determinant3(M) {
  return (
    M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) -
    M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) +
    M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
  );
}

function cloneMatrixN(matrix) {
  return matrix.map((row) => row.slice());
}

function multiplyMatrixVectorN(matrix, vector) {
  const n = matrix.length;
  const output = new Array(n).fill(0);
  for (let i = 0; i < n; i += 1) {
    let sum = 0;
    for (let j = 0; j < n; j += 1) {
      sum += matrix[i][j] * vector[j];
    }
    output[i] = sum;
  }
  return output;
}

function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomMatrixN(n) {
  let matrix = [];
  let guard = 0;
  do {
    matrix = Array.from({ length: n }, () => Array.from({ length: n }, () => randomInteger(-3, 3)));
    guard += 1;
  } while (Math.abs(determinantN(matrix)) < 1e-7 && guard < 18);
  return matrix;
}

function randomizeABMatrices() {
  const A = randomMatrixN(3);
  const B = randomMatrixN(3);
  stopAnimation();
  setMatrix("a", A);
  setMatrix("b", B);
  manualScenePreview = false;
  progress = 0;
  elements.progressSlider.value = "0";
  renderAll();
}

function determinantN(matrix) {
  const n = matrix.length;
  const a = cloneMatrixN(matrix);
  let det = 1;
  let sign = 1;
  for (let col = 0; col < n; col += 1) {
    let pivot = col;
    for (let row = col; row < n; row += 1) {
      if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) {
        pivot = row;
      }
    }
    if (Math.abs(a[pivot][col]) < 1e-10) {
      return 0;
    }
    if (pivot !== col) {
      const tmp = a[col];
      a[col] = a[pivot];
      a[pivot] = tmp;
      sign *= -1;
    }
    const pivotVal = a[col][col];
    det *= pivotVal;
    for (let row = col + 1; row < n; row += 1) {
      const factor = a[row][col] / pivotVal;
      for (let k = col; k < n; k += 1) {
        a[row][k] -= factor * a[col][k];
      }
    }
  }
  return det * sign;
}

function rrefWithPivots(matrix) {
  const a = cloneMatrixN(matrix);
  const rows = a.length;
  const cols = a[0].length;
  const pivots = [];
  let lead = 0;
  for (let r = 0; r < rows; r += 1) {
    if (lead >= cols) {
      break;
    }
    let i = r;
    while (i < rows && Math.abs(a[i][lead]) < 1e-10) {
      i += 1;
    }
    if (i === rows) {
      lead += 1;
      r -= 1;
      continue;
    }
    const tmp = a[r];
    a[r] = a[i];
    a[i] = tmp;

    const val = a[r][lead];
    for (let c = 0; c < cols; c += 1) {
      a[r][c] /= val;
    }
    for (let row = 0; row < rows; row += 1) {
      if (row === r) {
        continue;
      }
      const factor = a[row][lead];
      if (Math.abs(factor) < 1e-10) {
        continue;
      }
      for (let c = 0; c < cols; c += 1) {
        a[row][c] -= factor * a[r][c];
      }
    }
    pivots.push(lead);
    lead += 1;
  }
  return { rref: a, pivots };
}

function lift2to3(M) {
  return [
    [M[0][0], M[0][1], 0],
    [M[1][0], M[1][1], 0],
    [0, 0, 1]
  ];
}

function multiplyMatrixVector3(M, v) {
  return [
    M[0][0] * v[0] + M[0][1] * v[1] + M[0][2] * v[2],
    M[1][0] * v[0] + M[1][1] * v[1] + M[1][2] * v[2],
    M[2][0] * v[0] + M[2][1] * v[1] + M[2][2] * v[2]
  ];
}

function lerpMatrix2(from, to, t) {
  return [
    [
      from[0][0] + (to[0][0] - from[0][0]) * t,
      from[0][1] + (to[0][1] - from[0][1]) * t
    ],
    [
      from[1][0] + (to[1][0] - from[1][0]) * t,
      from[1][1] + (to[1][1] - from[1][1]) * t
    ]
  ];
}

function lerpMatrix3(from, to, t) {
  return [
    [
      from[0][0] + (to[0][0] - from[0][0]) * t,
      from[0][1] + (to[0][1] - from[0][1]) * t,
      from[0][2] + (to[0][2] - from[0][2]) * t
    ],
    [
      from[1][0] + (to[1][0] - from[1][0]) * t,
      from[1][1] + (to[1][1] - from[1][1]) * t,
      from[1][2] + (to[1][2] - from[1][2]) * t
    ],
    [
      from[2][0] + (to[2][0] - from[2][0]) * t,
      from[2][1] + (to[2][1] - from[2][1]) * t,
      from[2][2] + (to[2][2] - from[2][2]) * t
    ]
  ];
}

function formatNumber(value) {
  if (Math.abs(value) < 1e-9) {
    return "0";
  }
  const rounded = Math.round(value * 1000) / 1000;
  return String(rounded);
}

function latexNumber(value) {
  return formatNumber(value);
}

function latexVector(vec) {
  return "\\begin{bmatrix}" + vec.map((entry) => latexNumber(entry)).join("\\\\") + "\\end{bmatrix}";
}

function latexMatrix(matrix) {
  const rows = matrix.map((row) => row.map((entry) => latexNumber(entry)).join(" & "));
  return "\\begin{bmatrix}" + rows.join("\\\\") + "\\end{bmatrix}";
}

function latexMatrix2(M) {
  return latexMatrix(M);
}

function orientationText(det) {
  if (Math.abs(det) < 1e-8) {
    return "collapsed";
  }
  return det > 0 ? "preserved" : "reversed";
}

function currentProofMethod() {
  return activeLesson.proofMethods[proofMethodIndex] || activeLesson.proofMethods[0];
}

function currentProofStep() {
  const steps = currentProofMethod().steps;
  return steps[proofStepIndex] || steps[0];
}

function asOperation(value) {
  return Object.prototype.hasOwnProperty.call(OPERATION_HINTS, value) ? value : "applyA";
}

function compute(operationRaw) {
  const operation = asOperation(operationRaw);
  const A2 = readMatrix2("a");
  const B2 = readMatrix2("b");
  const A3 = readMatrix3("a");
  const B3 = readMatrix3("b");
  const vector3 = readVector();
  const vector2 = [vector3[0], vector3[1]];
  let effective2 = identity2();
  let effective3 = identity3();
  let explanation = "";

  if (operation === "applyA") {
    effective2 = A2;
    effective3 = A3;
    explanation = "Map action of \\(T_A\\).";
  } else if (operation === "applyB") {
    effective2 = B2;
    effective3 = B3;
    explanation = "Map action of \\(T_B\\).";
  } else if (operation === "addAB") {
    effective2 = addMatrices2(A2, B2);
    effective3 = addMatrices3(A3, B3);
    explanation = "Pointwise map sum \\(T_A+T_B\\).";
  } else if (operation === "multiplyAB") {
    effective2 = multiplyMatrices2(A2, B2);
    effective3 = multiplyMatrices3(A3, B3);
    explanation = "Composition \\(T_A\\circ T_B\\) (right-to-left).";
  } else {
    effective2 = multiplyMatrices2(B2, A2);
    effective3 = multiplyMatrices3(B3, A3);
    explanation = "Composition \\(T_B\\circ T_A\\) (order changed).";
  }

  if (visualMode !== "3d") {
    effective3 = lift2to3(effective2);
  }
  const result2 = multiplyMatrixVector2(effective2, vector2);
  const result3 = multiplyMatrixVector3(effective3, vector3);
  const det2 = determinant2(effective2);
  const det3 = determinant3(effective3);
  const det = visualMode === "3d" ? det3 : det2;

  return {
    operation,
    A: visualMode === "3d" ? A3 : A2,
    B: visualMode === "3d" ? B3 : B2,
    A2,
    B2,
    A3,
    B3,
    vector2,
    vector3,
    effective2,
    effective3,
    result2,
    result3,
    det2,
    det3,
    det,
    explanation
  };
}

function queueMathRender() {
  if (mathRenderQueued) {
    return;
  }
  mathRenderQueued = true;
  window.requestAnimationFrame(() => {
    mathRenderQueued = false;
    if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
      window.MathJax.typesetPromise().catch((error) => {
        console.error(error);
      });
    }
  });
}

function renderOperationHint() {
  elements.operationHint.innerHTML = OPERATION_HINTS[asOperation(elements.operationSelect.value)];
  queueMathRender();
}

function matrixEntryProductLatexN(A, B, i, j, n) {
  const terms = [];
  let sum = 0;
  for (let k = 0; k < n; k += 1) {
    terms.push(latexNumber(A[i][k]) + "\\cdot" + latexNumber(B[k][j]));
    sum += A[i][k] * B[k][j];
  }
  return "c_{" + (i + 1) + (j + 1) + "}=" + terms.join("+") + "=" + latexNumber(sum);
}

function matrixEntrySumLatexN(A, B, i, j) {
  const value = latexNumber(A[i][j] + B[i][j]);
  return "c_{" + (i + 1) + (j + 1) + "}=" + latexNumber(A[i][j]) + "+" + latexNumber(B[i][j]) + "=" + value;
}

function columnOf(matrix, j) {
  return matrix.map((row) => row[j]);
}

function buildCalculationPanel(computation) {
  const A = computation.A;
  const B = computation.B;
  const C = visualMode === "3d" ? computation.effective3 : computation.effective2;
  const n = visualMode === "3d" ? 3 : 2;
  let rule = "";
  let entries = "";

  if (computation.operation === "addAB") {
    rule = "C=A+B";
    const sumEntries = [];
    for (let i = 0; i < n; i += 1) {
      for (let j = 0; j < n; j += 1) {
        sumEntries.push(matrixEntrySumLatexN(A, B, i, j));
      }
    }
    entries = sumEntries.join(",\\;");
  } else if (computation.operation === "multiplyAB") {
    rule = "C=AB";
    const productEntries = [];
    for (let i = 0; i < n; i += 1) {
      for (let j = 0; j < n; j += 1) {
        productEntries.push(matrixEntryProductLatexN(A, B, i, j, n));
      }
    }
    entries = productEntries.join(",\\;");
  } else if (computation.operation === "multiplyBA") {
    rule = "C=BA";
    const productEntries = [];
    for (let i = 0; i < n; i += 1) {
      for (let j = 0; j < n; j += 1) {
        productEntries.push(matrixEntryProductLatexN(B, A, i, j, n));
      }
    }
    entries = productEntries.join(",\\;");
  } else if (computation.operation === "applyB") {
    rule = "C=B";
    entries = "c_{ij}=b_{ij}";
  } else {
    rule = "C=A";
    entries = "c_{ij}=a_{ij}";
  }

  elements.calcPanel.innerHTML =
    "<strong>Resultant map matrix</strong><br/>" +
    "\\(" +
    rule +
    "=" +
    latexMatrix(C) +
    "\\)<br/>" +
    "<strong>Entry calculations</strong><br/>" +
    "\\(" +
    entries +
    "\\)<br/>" +
    "<strong>Basis images under the map \\(T_C\\)</strong><br/>" +
    "\\(" +
    Array.from({ length: n }, (_, idx) => {
      const image = latexVector(columnOf(C, idx));
      return "T(e_" + (idx + 1) + ")=Ce_" + (idx + 1) + "=" + image;
    }).join(",\\quad ") +
    "\\)";
}

function buildExpandedIntuition(step, computation) {
  const mapSymbol =
    computation.operation === "multiplyAB"
      ? "T_A\\circ T_B"
      : computation.operation === "multiplyBA"
        ? "T_B\\circ T_A"
        : computation.operation === "addAB"
          ? "T_A+T_B"
          : computation.operation === "applyB"
            ? "T_B"
            : "T_A";

  const common =
    " In linear-map language, a matrix is not just a table of numbers: it is the coordinate encoding of a function that preserves vector addition and scalar multiplication. " +
    "Every statement in the proof is therefore a statement about how this function acts on basis vectors and then extends to all of the space by linearity. " +
    "In this step, the active map object is \\(" +
    mapSymbol +
    "\\).";

  const phaseSpecific =
    step.phase === "basis"
      ? " At this stage, the geometric meaning is that we are choosing the generating directions of the space. Once basis vectors are fixed, the map is determined by their images."
      : step.phase === "decompose"
        ? " Here we separate a general vector into basis components so each component can be tracked through the map independently."
        : step.phase === "map_components"
          ? " This line is where the map is actively applied to each component, revealing why matrix columns represent transformed basis vectors."
          : step.phase === "combine"
            ? " Now the mapped components are recombined; this is exactly the mechanism behind matrix-vector multiplication."
            : " This final line packages the argument into a theorem-level conclusion about linear maps and their matrix representations.";

  return (step.intuition || "") + common + phaseSpecific;
}

function renderComputation(computation) {
  const vector = visualMode === "3d" ? computation.vector3 : computation.vector2;
  const resultVector = visualMode === "3d" ? computation.result3 : computation.result2;
  const mapMatrix = visualMode === "3d" ? computation.effective3 : computation.effective2;

  elements.notationPanel.innerHTML =
    "\\(A=" +
    latexMatrix(computation.A) +
    "\\), \\(B=" +
    latexMatrix(computation.B) +
    "\\)<br/>" +
    "\\(v=" +
    latexVector(vector) +
    "\\)<br/>" +
    "\\(T=" +
    latexMatrix(mapMatrix) +
    "\\), \\(T(v)=" +
    latexVector(resultVector) +
    "\\)";

  const detText = formatNumber(computation.det);
  const absDetText = formatNumber(Math.abs(computation.det));
  const orientation = orientationText(computation.det);
  const invertibility = Math.abs(computation.det) > 1e-8 ? "invertible" : "non-invertible";
  const scaleLabel = visualMode === "3d" ? "volume" : "area";

  elements.resultPanel.innerHTML =
    computation.explanation +
    "<br/>" +
    "\\(\\det(T)=" +
    detText +
    "\\), \\(|\\det(T)|=" +
    absDetText +
    "\\) gives " +
    scaleLabel +
    " scale.<br/>Orientation is " +
    orientation +
    " and map is " +
    invertibility +
    ".";

  buildCalculationPanel(computation);

  queueMathRender();
}

function opacityClass(distance) {
  if (distance === 0) {
    return "current";
  }
  if (distance === 1) {
    return "near";
  }
  if (distance === 2) {
    return "mid";
  }
  return "far";
}

function getRigorousJustification(step) {
  const phase = step.phase || "full";
  const lessonId = activeLesson.id;

  if (lessonId === "standard") {
    if (phase === "basis") {
      return "Because \\(\\mathcal{B}=\\{e_1,e_2\\}\\) is a basis, every vector has a unique coordinate expansion; this is the representation theorem for finite-dimensional vector spaces.";
    }
    if (phase === "decompose") {
      return "This follows directly from linearity: additivity and homogeneity imply \\(T(\\alpha u+\\beta w)=\\alpha T(u)+\\beta T(w)\\), applied with \\(u=e_1,w=e_2\\).";
    }
    if (phase === "map_components") {
      return "By definition of matrix columns, \\(a_j=T(e_j)\\). Thus the map action on basis vectors is encoded columnwise, which is precisely how standard matrices are defined.";
    }
    if (phase === "combine") {
      return "Substituting \\(a_j=T(e_j)\\) into the linear combination gives \\(Ax=T(x)\\). Equality for arbitrary \\(x\\) proves equality of linear maps.";
    }
    return "Since all previous identities hold for arbitrary vectors and basis coordinates are unique, the map-level conclusion is fully justified.";
  }

  if (lessonId === "addition") {
    if (phase === "basis") {
      return "Matrix addition is entrywise and map addition is pointwise. The proof begins by writing both definitions explicitly on a generic vector.";
    }
    if (phase === "decompose") {
      return "Each coordinate of \\((A+B)v\\) expands into two sums, one from \\(A\\) and one from \\(B\\), by distributivity in \\(\\mathbb{R}\\).";
    }
    if (phase === "map_components") {
      return "Grouping terms by matrix shows the first grouped expression is exactly \\(Av\\), the second is \\(Bv\\), so the equality is structural, not heuristic.";
    }
    if (phase === "combine") {
      return "Because the identity holds for arbitrary \\(v\\), it is an identity of linear maps: \\(T_{A+B}=T_A+T_B\\).";
    }
    return "Closure and linearity in \\(\\mathcal{L}(V,W)\\) complete the vector-space argument rigorously.";
  }

  if (lessonId === "multiplication") {
    if (phase === "basis") {
      return "Fixing a basis identifies each linear map with a unique matrix. This establishes the coordinate model required for the composition theorem.";
    }
    if (phase === "decompose") {
      return "Composition is evaluated right-to-left by definition: \\((S\\circ T)(v)=S(T(v))\\). Therefore the first evaluated object is \\(T(v)\\).";
    }
    if (phase === "map_components") {
      return "Applying \\(S\\) to \\(T(v)\\) yields \\(A(Bv)\\). Associativity of scalar/vector arithmetic inside matrix products gives \\((AB)v\\).";
    }
    if (phase === "combine") {
      return "Equality on arbitrary vectors is the criterion for equality of linear maps; hence the representing matrices are equal.";
    }
    return "Associativity follows because both parenthesizations represent the same triple composition map on all vectors.";
  }

  if (lessonId === "inverse") {
    if (phase === "basis") {
      return "The finite-dimensional hypothesis allows rank-nullity and equivalences among injectivity, surjectivity, and bijectivity.";
    }
    if (phase === "decompose") {
      return "If \\(T\\) is invertible and \\(T(x)=0\\), apply \\(T^{-1}\\) to both sides to conclude \\(x=0\\); this is a direct algebraic implication.";
    }
    if (phase === "map_components") {
      return "Rank-nullity gives \\(\\dim\\ker T+\\dim\\operatorname{Im}T=\\dim V\\). With trivial kernel, image dimension is maximal, so \\(\\operatorname{Im}T=V\\).";
    }
    if (phase === "combine") {
      return "For maps \\(V\\to V\\) in finite dimensions, injective iff surjective; therefore trivial kernel implies bijective, hence invertible.";
    }
    return "Coordinate form of this theorem is the determinant criterion in \\(2\\times2\\), obtained from explicit inverse formula.";
  }

  if (lessonId === "rowColumnSpace") {
    if (phase === "basis") {
      return "The identity \\(Ax=\\sum_j x_j a_j\\) is the coordinate expansion of matrix-vector multiplication; it is an exact formula, not a heuristic.";
    }
    if (phase === "decompose") {
      return "The inclusion \\(\\operatorname{Im}(T_A)\\subseteq\\operatorname{span}\\{a_j\\}\\) and reverse inclusion via \\(a_j=Ae_j\\) establish equality by two containments.";
    }
    if (phase === "map_components") {
      return "Elementary row operations are left multiplication by invertible matrices, so they preserve linear dependence/independence relations among columns.";
    }
    if (phase === "combine") {
      return "Pivot-column theorem: pivot columns in the original matrix corresponding to pivots in RREF form a basis for the column space.";
    }
    return "Applying the same argument to \\(A^\\top\\) yields row-space statements, and rank-transpose invariance gives equal dimensions.";
  }

  if (lessonId === "injectiveSurjective") {
    if (phase === "basis") {
      return "Rank-nullity is the governing theorem: it quantitatively links kernel dimension and image dimension in finite-dimensional linear algebra.";
    }
    if (phase === "decompose") {
      return "Injective means \\(\\ker T=\\{0\\}\\); substituting into rank-nullity forces full image dimension and thus surjectivity.";
    }
    if (phase === "map_components") {
      return "Surjective means image dimension equals \\(n\\); rank-nullity then forces kernel dimension 0, giving injectivity.";
    }
    if (phase === "combine") {
      return "For maps \\(V\\to V\\), injective and surjective are equivalent finite-dimensional conditions; bijectivity then implies existence of a two-sided inverse.";
    }
    return "Matrix criteria (rank, determinant, invertibility) are coordinate translations of these map-level equivalences.";
  }

  if (phase === "basis") {
    return "The basis stage fixes the coordinate framework so subsequent map equalities are meaningful in matrix form.";
  }
  if (phase === "decompose") {
    return "This decomposition uses linearity to reduce a general vector statement to basis-level statements.";
  }
  if (phase === "map_components") {
    return "At this stage each basis component is mapped separately, giving column-wise or component-wise transformation equations.";
  }
  if (phase === "combine") {
    return "Recombining mapped components yields the target identity for arbitrary vectors, which is the rigorous equality criterion.";
  }
  return "The final statement is a theorem-level conclusion derived from identities already proven for arbitrary vectors.";
}

function renderProofLines(container, ensureVisible) {
  const method = currentProofMethod();
  container.innerHTML = "";
  let currentNode = null;

  method.steps.forEach((step, index) => {
    const line = document.createElement("div");
    line.className = "proof-line " + opacityClass(Math.abs(index - proofStepIndex));
    const justification = step.justification || getRigorousJustification(step);
    line.innerHTML =
      '<div class="proof-line-main">' +
      (index + 1).toString() +
      ". " +
      step.line +
      "</div>" +
      '<div class="proof-line-just">Justification: ' +
      justification +
      "</div>";
    line.addEventListener("click", () => {
      setProofStep(index, true);
    });
    container.append(line);
    if (index === proofStepIndex) {
      currentNode = line;
    }
  });

  if (ensureVisible && currentNode) {
    const targetTop = currentNode.offsetTop + currentNode.offsetHeight * 0.5 - container.clientHeight * 0.5;
    const nextTop = clamp(targetTop, 0, Math.max(0, container.scrollHeight - container.clientHeight));
    container.scrollTo({ top: nextTop, behavior: "smooth" });
  }
}

function renderProofMeta() {
  const method = currentProofMethod();
  const step = currentProofStep();

  elements.proofSelect.value = String(proofMethodIndex);
  elements.proofStrategy.textContent = "Strategy: " + method.strategy;
  elements.currentEquation.innerHTML = step.equation || "";
  elements.proofPrev.disabled = proofStepIndex <= 0;
  elements.proofNext.disabled = proofStepIndex >= method.steps.length - 1;
  elements.sceneCaption.textContent = step.caption || STEP_SCENE_CAPTION[step.phase || "full"];

  renderProofLines(elements.proofViewport, true);
  if (!elements.fullProofModal.hidden) {
    renderProofLines(elements.fullProofViewport, true);
  }

  queueMathRender();
}

function setProofMethod(index, animateStep) {
  proofMethodIndex = clamp(index, 0, activeLesson.proofMethods.length - 1);
  proofStepIndex = 0;
  setProofStep(0, animateStep);
}

function proofLineNeedsAnimation(step) {
  if (typeof step.animate === "boolean") {
    return step.animate;
  }
  return step.phase === "decompose" || step.phase === "map_components" || step.phase === "combine";
}

function getScenePhase() {
  return manualScenePreview ? "full" : activePhase;
}

function setProofStep(nextIndex, animateStep) {
  const method = currentProofMethod();
  proofStepIndex = clamp(nextIndex, 0, method.steps.length - 1);
  const step = currentProofStep();
  activePhase = step.phase || "full";
  manualScenePreview = false;

  if (step.operation) {
    elements.operationSelect.value = step.operation;
    renderOperationHint();
  }

  renderProofMeta();

  stopAnimation();
  if (animateStep && proofLineNeedsAnimation(step)) {
    progress = 0;
    elements.progressSlider.value = "0";
    renderAll();
    animateTo(1, 1150);
  } else {
    progress = 0;
    elements.progressSlider.value = "0";
    renderAll();
  }
}

function renderLessonText() {
  elements.lessonSelect.value = activeLesson.id;
  elements.lessonShortBlurb.textContent = activeLesson.shortBlurb;
  elements.lessonOverview.innerHTML = activeLesson.overview;
  elements.lessonNotation.innerHTML = "Notation: " + activeLesson.notation;
  elements.lessonTheorem.innerHTML = activeLesson.theorem;
  queueMathRender();
}

function populateLessonSelect() {
  elements.lessonSelect.innerHTML = "";
  LESSONS.forEach((lesson) => {
    const option = document.createElement("option");
    option.value = lesson.id;
    option.textContent = lesson.title;
    elements.lessonSelect.append(option);
  });
}

function populateProofSelect() {
  elements.proofSelect.innerHTML = "";
  activeLesson.proofMethods.forEach((method, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = method.title;
    elements.proofSelect.append(option);
  });
}

function setLesson(lesson) {
  activeLesson = lesson;
  setMatrix("a", lesson.exampleA);
  setMatrix("b", lesson.exampleB);
  setVector(lesson.exampleVector);
  elements.operationSelect.value = lesson.defaultOperation;

  renderLessonText();
  populateProofSelect();
  renderOperationHint();

  proofMethodIndex = 0;
  proofStepIndex = 0;
  setProofMethod(0, false);
  startGridFadeIn();
}

function setVisualMode(mode) {
  visualMode = mode === "3d" ? "3d" : "2d";
  elements.visualMode.value = visualMode;
  document.body.classList.toggle("is-2d", visualMode === "2d");
  document.body.classList.toggle("is-3d", visualMode === "3d");
  if (visualMode === "2d") {
    camera3D.isDragging = false;
    document.body.classList.remove("is-dragging");
  }
  renderAll();
}

function worldToScreen2D(point) {
  return [
    canvasState.width * 0.5 + point[0] * canvasState.scale2d,
    canvasState.height * 0.5 - point[1] * canvasState.scale2d
  ];
}

function project3D(point) {
  const angleY = camera3D.yaw;
  const angleX = camera3D.pitch;

  const x1 = point[0] * Math.cos(angleY) + point[2] * Math.sin(angleY);
  const z1 = -point[0] * Math.sin(angleY) + point[2] * Math.cos(angleY);
  const y1 = point[1] * Math.cos(angleX) - z1 * Math.sin(angleX);
  const z2 = point[1] * Math.sin(angleX) + z1 * Math.cos(angleX);

  const perspective = 1 / (1 + 0.08 * (z2 + camera3D.distance));
  const scale = canvasState.scale3d * perspective;

  return [canvasState.width * 0.5 + x1 * scale, canvasState.height * 0.54 - y1 * scale];
}

function drawSegmentProjected(from, to, color, alpha, width, projector) {
  const p1 = projector(from);
  const p2 = projector(to);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(p1[0], p1[1]);
  ctx.lineTo(p2[0], p2[1]);
  ctx.stroke();
  ctx.restore();
}

function drawArrowProjected(from, to, color, width, label, projector) {
  const start = projector(from);
  const end = projector(to);
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  if (length < 0.001) {
    return;
  }

  const ux = dx / length;
  const uy = dy / length;
  const head = 11;
  const wing = 5;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(start[0], start[1]);
  ctx.lineTo(end[0], end[1]);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(end[0], end[1]);
  ctx.lineTo(end[0] - ux * head - uy * wing, end[1] - uy * head + ux * wing);
  ctx.lineTo(end[0] - ux * head + uy * wing, end[1] - uy * head - ux * wing);
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = '600 13px "Alegreya Sans", "Trebuchet MS", sans-serif';
    ctx.fillStyle = color;
    ctx.fillText(label, end[0] + 5, end[1] - 5);
  }
  ctx.restore();
}

function drawBackground() {
  const gradient = ctx.createLinearGradient(0, 0, canvasState.width, canvasState.height);
  gradient.addColorStop(0, SCENE_COLORS.bgTop);
  gradient.addColorStop(1, SCENE_COLORS.bgBottom);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvasState.width, canvasState.height);

  const glow = ctx.createRadialGradient(
    canvasState.width * 0.78,
    canvasState.height * 0.2,
    20,
    canvasState.width * 0.78,
    canvasState.height * 0.2,
    canvasState.width * 0.55
  );
  glow.addColorStop(0, SCENE_COLORS.glow);
  glow.addColorStop(1, "rgba(245, 158, 11, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvasState.width, canvasState.height);
}

function drawGrid2D(matrix, color, alpha, width) {
  const R = canvasState.range;
  for (let i = -R; i <= R; i += 1) {
    drawSegmentProjected(
      multiplyMatrixVector2(matrix, [-R, i]),
      multiplyMatrixVector2(matrix, [R, i]),
      color,
      alpha,
      width,
      worldToScreen2D
    );
    drawSegmentProjected(
      multiplyMatrixVector2(matrix, [i, -R]),
      multiplyMatrixVector2(matrix, [i, R]),
      color,
      alpha,
      width,
      worldToScreen2D
    );
  }
}

function drawAxes2D(matrix, color, alpha) {
  const R = canvasState.range;
  drawSegmentProjected(
    multiplyMatrixVector2(matrix, [-R, 0]),
    multiplyMatrixVector2(matrix, [R, 0]),
    color,
    alpha,
    2,
    worldToScreen2D
  );
  drawSegmentProjected(
    multiplyMatrixVector2(matrix, [0, -R]),
    multiplyMatrixVector2(matrix, [0, R]),
    color,
    alpha,
    2,
    worldToScreen2D
  );
}

function drawVectorComponents2D(v, matrix, transformed) {
  if (!transformed) {
    const first = [v[0], 0];
    drawArrowProjected([0, 0], first, SCENE_COLORS.components, 1.8, "x e1", worldToScreen2D);
    drawArrowProjected(first, [v[0], v[1]], SCENE_COLORS.components, 1.8, "y e2", worldToScreen2D);
    return;
  }
  const te1 = multiplyMatrixVector2(matrix, [1, 0]);
  const te2 = multiplyMatrixVector2(matrix, [0, 1]);
  const first = scale2(te1, v[0]);
  const secondEnd = add2(first, scale2(te2, v[1]));
  drawArrowProjected([0, 0], first, SCENE_COLORS.components, 2, "x T(e1)", worldToScreen2D);
  drawArrowProjected(first, secondEnd, SCENE_COLORS.components, 2, "y T(e2)", worldToScreen2D);
}

function drawScene2D(computation) {
  const interpolation = lerpMatrix2(identity2(), computation.effective2, progress);
  const source = computation.vector2;
  const transformed = multiplyMatrixVector2(interpolation, source);
  const scenePhase = getScenePhase();

  const showStandardBasis = scenePhase === "basis" || scenePhase === "decompose";
  const showSourceVector = scenePhase === "decompose" || scenePhase === "map_components" || scenePhase === "combine" || scenePhase === "full";
  const showMappedBasis = scenePhase === "map_components" || scenePhase === "combine" || scenePhase === "full";
  const showTransformedGrid = showMappedBasis;
  const showMappedComponents = scenePhase === "map_components" || scenePhase === "combine";
  const showTransformedVector = scenePhase === "combine" || scenePhase === "full";

  drawGrid2D(identity2(), SCENE_COLORS.gridBase, 0.4 * gridIntroAlpha, 1);
  drawAxes2D(identity2(), SCENE_COLORS.axisBase, 0.82 * gridIntroAlpha);
  if (showTransformedGrid) {
    drawGrid2D(interpolation, SCENE_COLORS.gridTransformed, 0.8 * gridIntroAlpha, 1.25);
    drawAxes2D(interpolation, SCENE_COLORS.axisTransformed, 0.95 * gridIntroAlpha);
  }

  if (showStandardBasis) {
    drawArrowProjected([0, 0], [1, 0], SCENE_COLORS.basis1, 2.2, "e1", worldToScreen2D);
    drawArrowProjected([0, 0], [0, 1], SCENE_COLORS.basis2, 2.2, "e2", worldToScreen2D);
  }

  if (showSourceVector) {
    drawArrowProjected([0, 0], source, SCENE_COLORS.source, 2.3, "v", worldToScreen2D);
  }

  if (scenePhase === "decompose") {
    drawVectorComponents2D(source, interpolation, false);
  }

  if (showMappedComponents) {
    drawVectorComponents2D(source, interpolation, true);
  }

  if (showMappedBasis) {
    drawArrowProjected(
      [0, 0],
      multiplyMatrixVector2(interpolation, [1, 0]),
      SCENE_COLORS.basis1,
      2.2,
      "T(e1)",
      worldToScreen2D
    );
    drawArrowProjected(
      [0, 0],
      multiplyMatrixVector2(interpolation, [0, 1]),
      SCENE_COLORS.basis2,
      2.2,
      "T(e2)",
      worldToScreen2D
    );
  }

  if (showTransformedVector) {
    drawArrowProjected(
      [0, 0],
      transformed,
      SCENE_COLORS.transformed,
      2.8,
      progress < 0.999 ? "T_t(v)" : "T(v)",
      worldToScreen2D
    );
  }
}

function drawGrid3D(matrix3, color, alpha, width, zLevel) {
  const R = canvasState.range;
  for (let i = -R; i <= R; i += 1) {
    drawSegmentProjected(
      multiplyMatrixVector3(matrix3, [-R, i, zLevel]),
      multiplyMatrixVector3(matrix3, [R, i, zLevel]),
      color,
      alpha,
      width,
      project3D
    );
    drawSegmentProjected(
      multiplyMatrixVector3(matrix3, [i, -R, zLevel]),
      multiplyMatrixVector3(matrix3, [i, R, zLevel]),
      color,
      alpha,
      width,
      project3D
    );
  }
}

function drawLattice3D(matrix3, color, alpha, width) {
  const R = canvasState.range;
  for (let y = -R; y <= R; y += 1) {
    for (let z = -R; z <= R; z += 1) {
      drawSegmentProjected(
        multiplyMatrixVector3(matrix3, [-R, y, z]),
        multiplyMatrixVector3(matrix3, [R, y, z]),
        color,
        alpha,
        width,
        project3D
      );
    }
  }
  for (let x = -R; x <= R; x += 1) {
    for (let z = -R; z <= R; z += 1) {
      drawSegmentProjected(
        multiplyMatrixVector3(matrix3, [x, -R, z]),
        multiplyMatrixVector3(matrix3, [x, R, z]),
        color,
        alpha,
        width,
        project3D
      );
    }
  }
  for (let x = -R; x <= R; x += 1) {
    for (let y = -R; y <= R; y += 1) {
      drawSegmentProjected(
        multiplyMatrixVector3(matrix3, [x, y, -R]),
        multiplyMatrixVector3(matrix3, [x, y, R]),
        color,
        alpha,
        width,
        project3D
      );
    }
  }
}

function drawAxes3D(matrix3) {
  const R = canvasState.range;
  drawArrowProjected(
    [0, 0, 0],
    multiplyMatrixVector3(matrix3, [R, 0, 0]),
    SCENE_COLORS.basis1,
    2.1,
    "x",
    project3D
  );
  drawArrowProjected(
    [0, 0, 0],
    multiplyMatrixVector3(matrix3, [0, R, 0]),
    SCENE_COLORS.basis2,
    2.1,
    "y",
    project3D
  );
  drawArrowProjected(
    [0, 0, 0],
    multiplyMatrixVector3(matrix3, [0, 0, R]),
    "#5f5f5f",
    2.1,
    "z",
    project3D
  );
}

function drawVectorComponents3D(v, matrix3, transformed) {
  if (!transformed) {
    const p1 = [v[0], 0, 0];
    const p2 = [v[0], v[1], 0];
    const p3 = [v[0], v[1], v[2]];
    drawArrowProjected([0, 0, 0], p1, SCENE_COLORS.components, 1.8, "x e1", project3D);
    drawArrowProjected(p1, p2, SCENE_COLORS.components, 1.8, "y e2", project3D);
    drawArrowProjected(p2, p3, SCENE_COLORS.components, 1.8, "z e3", project3D);
    return;
  }

  const te1 = multiplyMatrixVector3(matrix3, [1, 0, 0]);
  const te2 = multiplyMatrixVector3(matrix3, [0, 1, 0]);
  const te3 = multiplyMatrixVector3(matrix3, [0, 0, 1]);

  const p1 = scale3(te1, v[0]);
  const p2 = add3(p1, scale3(te2, v[1]));
  const p3 = add3(p2, scale3(te3, v[2]));

  drawArrowProjected([0, 0, 0], p1, SCENE_COLORS.components, 2, "x T(e1)", project3D);
  drawArrowProjected(p1, p2, SCENE_COLORS.components, 2, "y T(e2)", project3D);
  drawArrowProjected(p2, p3, SCENE_COLORS.components, 2, "z T(e3)", project3D);
}

function drawScene3D(computation) {
  const interpolation = lerpMatrix3(identity3(), computation.effective3, progress);
  const source = computation.vector3;
  const transformed = multiplyMatrixVector3(interpolation, source);
  const scenePhase = getScenePhase();

  const showStandardBasis = scenePhase === "basis" || scenePhase === "decompose";
  const showSourceVector = scenePhase === "decompose" || scenePhase === "map_components" || scenePhase === "combine" || scenePhase === "full";
  const showMappedBasis = scenePhase === "map_components" || scenePhase === "combine" || scenePhase === "full";
  const showMappedComponents = scenePhase === "map_components" || scenePhase === "combine";
  const showTransformedVector = scenePhase === "combine" || scenePhase === "full";

  drawLattice3D(identity3(), SCENE_COLORS.gridBase, 0.16 * gridIntroAlpha, 0.9);
  drawGrid3D(identity3(), SCENE_COLORS.gridBase, 0.32 * gridIntroAlpha, 1.05, 0);
  if (showMappedBasis) {
    drawLattice3D(interpolation, SCENE_COLORS.gridTransformed, 0.12 * gridIntroAlpha, 0.85);
    drawGrid3D(interpolation, SCENE_COLORS.gridTransformed, 0.62 * gridIntroAlpha, 1.1, 0);
  }

  if (showStandardBasis) {
    drawAxes3D(identity3());
  }
  if (showMappedBasis) {
    drawAxes3D(interpolation);
  }

  if (showSourceVector) {
    drawArrowProjected([0, 0, 0], source, SCENE_COLORS.source, 2.3, "v", project3D);
  }

  if (scenePhase === "decompose") {
    drawVectorComponents3D(source, interpolation, false);
  }

  if (showMappedComponents) {
    drawVectorComponents3D(source, interpolation, true);
  }

  if (showTransformedVector) {
    drawArrowProjected(
      [0, 0, 0],
      transformed,
      SCENE_COLORS.transformed,
      2.8,
      progress < 0.999 ? "T_t(v)" : "T(v)",
      project3D
    );
  }
}

function drawOverlay(computation) {
  const scenePhase = getScenePhase();
  ctx.save();
  ctx.fillStyle = SCENE_COLORS.overlayBg;
  ctx.strokeStyle = SCENE_COLORS.overlayStroke;
  ctx.lineWidth = 1;
  ctx.fillRect(14, 14, 320, 74);
  ctx.strokeRect(14, 14, 320, 74);
  ctx.font = '600 13px "Alegreya Sans", "Trebuchet MS", sans-serif';
  ctx.fillStyle = SCENE_COLORS.overlayInk;
  ctx.fillText("Mode: " + visualMode.toUpperCase() + "   Interpolation t=" + formatNumber(progress), 24, 35);
  ctx.fillText("det(T)=" + formatNumber(computation.det) + "   phase=" + scenePhase, 24, 56);
  ctx.fillText(manualScenePreview ? "Manual transform preview" : "Proof-line-driven visualization", 24, 77);
  ctx.restore();
}

function drawScene(computation) {
  if (!canvasState.width || !canvasState.height) {
    return;
  }
  drawBackground();
  if (visualMode === "3d") {
    drawScene3D(computation);
  } else {
    drawScene2D(computation);
  }
  drawOverlay(computation);
}

function renderAll() {
  const computation = compute(elements.operationSelect.value);
  lastComputation = computation;
  renderComputation(computation);
  drawScene(computation);
}

function resizeCanvas() {
  const rect = elements.matrixCanvas.getBoundingClientRect();
  const width = Math.max(320, Math.round(rect.width));
  const height = Math.max(280, Math.round(rect.height));
  const ratio = window.devicePixelRatio || 1;

  elements.matrixCanvas.style.width = width + "px";
  elements.matrixCanvas.style.height = height + "px";
  elements.matrixCanvas.width = Math.floor(width * ratio);
  elements.matrixCanvas.height = Math.floor(height * ratio);

  canvasState.width = width;
  canvasState.height = height;
  canvasState.ratio = ratio;
  canvasState.scale2d = Math.min(width, height) / (canvasState.range * 2.2);
  canvasState.scale3d = Math.min(width, height) / 8.3;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(ratio, ratio);
  if (lastComputation) {
    drawScene(lastComputation);
  }
}

function stopAnimation() {
  if (animationHandle) {
    cancelAnimationFrame(animationHandle);
    animationHandle = 0;
  }
}

function easeInOutCubic(x) {
  if (x < 0.5) {
    return 4 * x * x * x;
  }
  return 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function animateTo(target, durationMs) {
  stopAnimation();
  const start = performance.now();
  const startValue = progress;
  const clampedTarget = clamp(target, 0, 1);

  const frame = (now) => {
    const alpha = clamp((now - start) / durationMs, 0, 1);
    progress = startValue + (clampedTarget - startValue) * easeInOutCubic(alpha);
    elements.progressSlider.value = String(progress);
    if (lastComputation) {
      drawScene(lastComputation);
    }
    if (alpha < 1) {
      animationHandle = requestAnimationFrame(frame);
    } else {
      animationHandle = 0;
    }
  };

  animationHandle = requestAnimationFrame(frame);
}

function startGridFadeIn() {
  if (gridIntroHandle) {
    cancelAnimationFrame(gridIntroHandle);
    gridIntroHandle = 0;
  }
  gridIntroAlpha = 0;
  const start = performance.now();
  const duration = 900;

  const tick = (now) => {
    const t = clamp((now - start) / duration, 0, 1);
    gridIntroAlpha = easeInOutCubic(t);
    if (lastComputation) {
      drawScene(lastComputation);
    }
    if (t < 1) {
      gridIntroHandle = requestAnimationFrame(tick);
    } else {
      gridIntroAlpha = 1;
      gridIntroHandle = 0;
    }
  };
  gridIntroHandle = requestAnimationFrame(tick);
}

function onCanvasPointerDown(event) {
  if (visualMode !== "3d") {
    return;
  }
  camera3D.isDragging = true;
  camera3D.pointerId = event.pointerId;
  camera3D.lastX = event.clientX;
  camera3D.lastY = event.clientY;
  elements.matrixCanvas.setPointerCapture(event.pointerId);
  document.body.classList.add("is-dragging");
}

function onCanvasPointerMove(event) {
  if (visualMode !== "3d" || !camera3D.isDragging || camera3D.pointerId !== event.pointerId) {
    return;
  }
  const dx = event.clientX - camera3D.lastX;
  const dy = event.clientY - camera3D.lastY;
  camera3D.lastX = event.clientX;
  camera3D.lastY = event.clientY;
  camera3D.yaw += dx * 0.008;
  camera3D.pitch = clamp(camera3D.pitch + dy * 0.008, -1.35, 1.35);
  if (lastComputation) {
    drawScene(lastComputation);
  }
}

function endCanvasDrag(event) {
  if (camera3D.pointerId !== null && event.pointerId === camera3D.pointerId) {
    try {
      elements.matrixCanvas.releasePointerCapture(event.pointerId);
    } catch {
      // No-op: capture may already be released by browser.
    }
  }
  camera3D.isDragging = false;
  camera3D.pointerId = null;
  document.body.classList.remove("is-dragging");
}

function onCanvasWheel(event) {
  if (visualMode !== "3d") {
    return;
  }
  event.preventDefault();
  camera3D.distance = clamp(camera3D.distance + event.deltaY * 0.012, 4.2, 18);
  if (lastComputation) {
    drawScene(lastComputation);
  }
}

function setActiveTab(tab) {
  activeTab = tab === "notationLab" ? "notationLab" : "studio";
  const isStudio = activeTab === "studio";
  elements.studioTab.hidden = !isStudio;
  elements.notationLabTab.hidden = isStudio;
  elements.tabStudio.classList.toggle("active", isStudio);
  elements.tabNotationLab.classList.toggle("active", !isStudio);
  if (!isStudio) {
    stopAnimation();
  } else {
    window.requestAnimationFrame(() => {
      resizeCanvas();
      renderAll();
    });
  }
  queueMathRender();
}

function unitVector(n, index) {
  return Array.from({ length: n }, (_, i) => (i === index ? 1 : 0));
}

function sampleVectorN(n) {
  return Array.from({ length: n }, (_, i) => {
    const base = i + 1;
    return i % 2 === 0 ? base : -base;
  });
}

function allCellsOfColumn(n, j) {
  return Array.from({ length: n }, (_, r) => [r, j]);
}

function allCellsOfRow(n, i) {
  return Array.from({ length: n }, (_, c) => [i, c]);
}

function buildLabStepsColumnImage(n, matrix) {
  const j = Math.min(1, n - 1);
  const ej = unitVector(n, j);
  const colJ = columnOf(matrix, j);
  return [
    {
      equation: "\\(e_{" + (j + 1) + "}=" + latexVector(ej) + "\\)",
      what: "Choose the standard basis vector \\(e_{" + (j + 1) + "}\\).",
      why:
        "Basis vectors isolate one coordinate direction at a time. This is the formal reason column-wise proofs work: they probe the map using basis inputs.",
      primaryCells: [],
      secondaryCells: [],
      vectors: [{ label: "Basis input", value: "\\(e_{" + (j + 1) + "}=" + latexVector(ej) + "\\)" }]
    },
    {
      equation:
        "\\(A e_{" +
        (j + 1) +
        "}=" +
        latexMatrix(matrix) +
        latexVector(ej) +
        "=" +
        latexVector(colJ) +
        "\\)",
      what: "Multiply \\(A\\) by \\(e_{" + (j + 1) + "}\\): only column \\(" + (j + 1) + "\\) survives.",
      why:
        "Because \\(e_j\\) has a single 1 and all other entries 0, matrix multiplication keeps exactly one column and zeroes the rest.",
      primaryCells: allCellsOfColumn(n, j),
      secondaryCells: [],
      vectors: [
        { label: "Input vector", value: "\\(e_{" + (j + 1) + "}\\)" },
        { label: "Output vector", value: "\\(A e_{" + (j + 1) + "}=" + latexVector(colJ) + "\\)" }
      ]
    },
    {
      equation: "\\(A=[a_1\\ \\cdots\\ a_n],\\;A e_j=a_j\\)",
      what: "Abstract the calculation: each column is an image of a basis vector.",
      why:
        "This identity is exact for every \\(j\\). It is the bridge from notation to map semantics: columns are not arbitrary entries, they are transformed basis vectors.",
      primaryCells: allCellsOfColumn(n, j),
      secondaryCells: [],
      vectors: [{ label: "Column image", value: "\\(a_{" + (j + 1) + "}=" + latexVector(colJ) + "\\)" }]
    }
  ];
}

function buildLabStepsRowDot(n, matrix) {
  const i = Math.min(1, n - 1);
  const x = sampleVectorN(n);
  const row = matrix[i];
  const y = multiplyMatrixVectorN(matrix, x);
  const sumTerms = row.map((entry, k) => latexNumber(entry) + "\\cdot" + latexNumber(x[k])).join("+");
  return [
    {
      equation: "\\((Ax)_{" + (i + 1) + "}=r_{" + (i + 1) + "}\\cdot x\\)",
      what: "Focus on output coordinate \\((Ax)_{" + (i + 1) + "}\\): it is a dot product with row \\(" + (i + 1) + "\\).",
      why:
        "Each row is a linear functional on input coordinates. The \\(i\\)-th row extracts the \\(i\\)-th scalar component of the transformed vector.",
      primaryCells: allCellsOfRow(n, i),
      secondaryCells: [],
      vectors: [
        { label: "Input", value: "\\(x=" + latexVector(x) + "\\)" },
        { label: "Row functional", value: "\\(r_{" + (i + 1) + "}=" + latexVector(row) + "\\)" }
      ]
    },
    {
      equation:
        "\\((Ax)_{" +
        (i + 1) +
        "}=" +
        row.map((_, k) => "a_{" + (i + 1) + (k + 1) + "}x_{" + (k + 1) + "}").join("+") +
        "\\)",
      what: "Expand the dot product into the coordinate summation formula.",
      why:
        "This is the definition of matrix multiplication by rows: each output scalar is a weighted sum of input coordinates with row entries as weights.",
      primaryCells: allCellsOfRow(n, i),
      secondaryCells: [],
      vectors: [{ label: "Coordinate rule", value: "\\((Ax)_{" + (i + 1) + "}\\) as weighted sum." }]
    },
    {
      equation:
        "\\((Ax)_{" +
        (i + 1) +
        "}=" +
        sumTerms +
        "=" +
        latexNumber(y[i]) +
        ",\\quad Ax=" +
        latexVector(y) +
        "\\)",
      what: "Evaluate the formula numerically on a concrete vector.",
      why:
        "The concrete arithmetic verifies the symbolic row formula and shows exactly where each scalar in the output comes from.",
      primaryCells: allCellsOfRow(n, i),
      secondaryCells: [],
      vectors: [
        { label: "Input", value: "\\(x=" + latexVector(x) + "\\)" },
        { label: "Output", value: "\\(Ax=" + latexVector(y) + "\\)" }
      ]
    }
  ];
}

function buildLabStepsColumnSpace(n, matrix) {
  const { pivots } = rrefWithPivots(matrix);
  const pivotSet = new Set(pivots);
  const nonPivots = Array.from({ length: n }, (_, j) => j).filter((j) => !pivotSet.has(j));
  return [
    {
      equation:
        "\\(\\operatorname{Col}(A)=\\operatorname{span}\\{a_1,\\dots,a_" +
        n +
        "\\},\\quad A=[a_1\\ \\cdots\\ a_" +
        n +
        "]\\)",
      what: "Start from the definition: column space is the span of all columns.",
      why:
        "For every input \\(x\\), output \\(Ax\\) is a linear combination of columns, so columns generate the full image.",
      primaryCells: [],
      secondaryCells: [],
      vectors: [{ label: "Rank", value: "\\(\\operatorname{rank}(A)=" + pivots.length + "\\)" }]
    },
    {
      equation:
        "\\(\\text{Pivot indices}=" +
        (pivots.length ? "\\{" + pivots.map((j) => j + 1).join(",") + "\\}" : "\\varnothing") +
        "\\)",
      what: "Compute RREF and read pivot-column indices.",
      why:
        "Pivot columns correspond to linearly independent directions. Non-pivot columns are linear combinations of earlier pivot columns.",
      primaryCells: pivots.flatMap((j) => allCellsOfColumn(n, j)),
      secondaryCells: nonPivots.flatMap((j) => allCellsOfColumn(n, j)),
      vectors: [{ label: "Pivot set", value: "\\(\\mathcal{P}=" + (pivots.length ? "\\{" + pivots.map((j) => j + 1).join(",") + "\\}" : "\\varnothing") + "\\)" }]
    },
    {
      equation:
        "\\(\\mathcal{B}_{\\operatorname{Col}}=\\{a_j\\mid j\\in\\mathcal{P}\\},\\quad \\dim\\operatorname{Col}(A)=" +
        pivots.length +
        "\\)",
      what: "Take original columns at pivot indices as a basis for \\(\\operatorname{Col}(A)\\).",
      why:
        "Pivot-column theorem: those original columns remain independent and span the same column space after reversing row-operation coordinate changes.",
      primaryCells: pivots.flatMap((j) => allCellsOfColumn(n, j)),
      secondaryCells: nonPivots.flatMap((j) => allCellsOfColumn(n, j)),
      vectors: pivots.map((j) => ({
        label: "Basis column a_" + (j + 1),
        value: "\\(a_{" + (j + 1) + "}=" + latexVector(columnOf(matrix, j)) + "\\)"
      }))
    }
  ];
}

function buildLabStepsInjectiveSurjective(n, matrix) {
  const { pivots } = rrefWithPivots(matrix);
  const rank = pivots.length;
  const fullRank = rank === n;
  const det = determinantN(matrix);
  return [
    {
      equation:
        "\\(\\ker(A)=\\{0\\}\\Longleftrightarrow \\operatorname{rank}(A)=n\\Longleftrightarrow \\text{pivot in every column}\\)",
      what: "Injectivity test: check whether every input direction survives.",
      why:
        "A nontrivial kernel appears exactly when some input direction is collapsed. In RREF this appears as missing pivot columns.",
      primaryCells: pivots.flatMap((j) => allCellsOfColumn(n, j)),
      secondaryCells: [],
      vectors: [
        {
          label: "Injective?",
          value: fullRank ? "\\(\\text{Yes: }\\ker(A)=\\{0\\}\\)" : "\\(\\text{No: }\\dim\\ker(A)=" + (n - rank) + "\\)"
        }
      ]
    },
    {
      equation:
        "\\(\\operatorname{Im}(A)=\\mathbb{F}^" +
        n +
        "\\Longleftrightarrow \\operatorname{rank}(A)=n\\Longleftrightarrow \\text{pivot in every row}\\)",
      what: "Surjectivity test: check whether every output direction is hit.",
      why:
        "If rank is below \\(n\\), image dimension is too small to fill the codomain. Full rank means the map reaches all codomain coordinates.",
      primaryCells: pivots.flatMap((j) => allCellsOfColumn(n, j)),
      secondaryCells: [],
      vectors: [
        {
          label: "Surjective?",
          value: fullRank ? "\\(\\text{Yes: }\\operatorname{Im}(A)=\\mathbb{F}^" + n + "\\)" : "\\(\\text{No: }\\dim\\operatorname{Im}(A)=" + rank + "\\)"
        }
      ]
    },
    {
      equation:
        "\\(\\text{Bijective}\\Longleftrightarrow \\operatorname{rank}(A)=n\\Longleftrightarrow \\det(A)\\neq0,\\quad \\det(A)=" +
        latexNumber(det) +
        "\\)",
      what: "Combine both tests: bijective exactly when injective and surjective both hold.",
      why:
        "For square finite-dimensional maps, injective and surjective are equivalent. Determinant gives the same criterion in one scalar test.",
      primaryCells: pivots.flatMap((j) => allCellsOfColumn(n, j)),
      secondaryCells: [],
      vectors: [
        {
          label: "Bijective?",
          value: fullRank ? "\\(\\text{Yes: invertible}\\)" : "\\(\\text{No: not invertible}\\)"
        }
      ]
    }
  ];
}

function buildNotationLabSteps() {
  const n = labState.n;
  const matrix = labState.matrix;
  if (labState.concept === "row-dot") {
    return buildLabStepsRowDot(n, matrix);
  }
  if (labState.concept === "column-space") {
    return buildLabStepsColumnSpace(n, matrix);
  }
  if (labState.concept === "injective-surjective") {
    return buildLabStepsInjectiveSurjective(n, matrix);
  }
  return buildLabStepsColumnImage(n, matrix);
}

function renderLabMatrix(step) {
  const table = document.createElement("table");
  table.className = "lab-table";
  const body = document.createElement("tbody");
  const primary = new Set((step.primaryCells || []).map(([r, c]) => r + ":" + c));
  const secondary = new Set((step.secondaryCells || []).map(([r, c]) => r + ":" + c));

  for (let r = 0; r < labState.n; r += 1) {
    const tr = document.createElement("tr");
    for (let c = 0; c < labState.n; c += 1) {
      const td = document.createElement("td");
      const input = document.createElement("input");
      input.type = "number";
      input.step = "1";
      input.className = "lab-cell-input";
      input.value = String(Math.round(labState.matrix[r][c]));
      input.addEventListener("input", () => {
        const parsed = Number(input.value);
        labState.matrix[r][c] = Number.isFinite(parsed) ? Math.round(parsed) : 0;
        rebuildNotationLab(false);
      });
      td.append(input);
      const key = r + ":" + c;
      if (primary.has(key)) {
        td.classList.add("hl-primary");
      } else if (secondary.has(key)) {
        td.classList.add("hl-secondary");
      }
      tr.append(td);
    }
    body.append(tr);
  }

  table.append(body);
  elements.labMatrixHost.innerHTML = "";
  elements.labMatrixHost.append(table);
}

function renderLabVectors(step) {
  elements.labVectorHost.innerHTML = "";
  const vectors = step.vectors || [];
  if (!vectors.length) {
    const empty = document.createElement("div");
    empty.className = "lab-vector-box";
    empty.textContent = "No active highlighted vectors/scalars on this step.";
    elements.labVectorHost.append(empty);
    return;
  }
  vectors.forEach((entry) => {
    const box = document.createElement("div");
    box.className = "lab-vector-box";
    box.innerHTML = "<strong>" + entry.label + "</strong><br/>" + entry.value;
    elements.labVectorHost.append(box);
  });
}

function renderNotationLab() {
  if (!labState.steps.length) {
    return;
  }
  labState.stepIndex = clamp(labState.stepIndex, 0, labState.steps.length - 1);
  const step = labState.steps[labState.stepIndex];
  elements.labStepCounter.textContent = "Step " + (labState.stepIndex + 1) + " of " + labState.steps.length;
  elements.labEquation.innerHTML = step.equation;
  elements.labWhat.innerHTML = step.what;
  elements.labWhy.innerHTML = step.why;
  elements.labPrev.disabled = labState.stepIndex <= 0;
  elements.labNext.disabled = labState.stepIndex >= labState.steps.length - 1;
  renderLabMatrix(step);
  renderLabVectors(step);
  queueMathRender();
}

function rebuildNotationLab(resetStep) {
  if (resetStep) {
    labState.stepIndex = 0;
  }
  labState.steps = buildNotationLabSteps();
  renderNotationLab();
}

function initializeNotationLab() {
  labState.n = clamp(Number(elements.labDimension.value) || 3, 2, 6);
  labState.concept = elements.labConcept.value || "column-image";
  labState.matrix = randomMatrixN(labState.n);
  labState.stepIndex = 0;
  rebuildNotationLab(true);
}

function openIntuition() {
  const step = currentProofStep();
  const computation = lastComputation || compute(elements.operationSelect.value);
  elements.intuitionBody.innerHTML = buildExpandedIntuition(step, computation);
  elements.intuitionModal.hidden = false;
  queueMathRender();
}

function closeIntuition() {
  elements.intuitionModal.hidden = true;
}

function openFullProof() {
  renderProofLines(elements.fullProofViewport, false);
  elements.fullProofModal.hidden = false;
  renderProofLines(elements.fullProofViewport, true);
  queueMathRender();
}

function closeFullProof() {
  elements.fullProofModal.hidden = true;
}

function registerListeners() {
  elements.tabStudio.addEventListener("click", () => {
    setActiveTab("studio");
  });

  elements.tabNotationLab.addEventListener("click", () => {
    setActiveTab("notationLab");
  });

  elements.lessonSelect.addEventListener("change", () => {
    const lesson = LESSONS.find((item) => item.id === elements.lessonSelect.value) || LESSONS[0];
    setLesson(lesson);
  });

  elements.randomizeAB.addEventListener("click", () => {
    randomizeABMatrices();
  });

  elements.visualMode.addEventListener("change", () => {
    setVisualMode(elements.visualMode.value);
  });

  elements.operationSelect.addEventListener("change", () => {
    renderOperationHint();
    manualScenePreview = false;
    progress = 0;
    elements.progressSlider.value = "0";
    renderAll();
  });

  elements.proofSelect.addEventListener("change", () => {
    setProofMethod(Number(elements.proofSelect.value) || 0, false);
  });

  elements.proofPrev.addEventListener("click", () => {
    setProofStep(proofStepIndex - 1, true);
  });

  elements.proofNext.addEventListener("click", () => {
    setProofStep(proofStepIndex + 1, true);
  });

  elements.openIntuition.addEventListener("click", openIntuition);
  elements.closeIntuition.addEventListener("click", closeIntuition);
  elements.intuitionModal.addEventListener("click", (event) => {
    if (event.target === elements.intuitionModal) {
      closeIntuition();
    }
  });

  elements.expandProof.addEventListener("click", openFullProof);
  elements.closeFullProof.addEventListener("click", closeFullProof);
  elements.fullProofModal.addEventListener("click", (event) => {
    if (event.target === elements.fullProofModal) {
      closeFullProof();
    }
  });

  elements.progressSlider.addEventListener("input", () => {
    manualScenePreview = true;
    progress = clamp(Number(elements.progressSlider.value), 0, 1);
    if (lastComputation) {
      drawScene(lastComputation);
    } else {
      renderAll();
    }
  });

  elements.playAnimation.addEventListener("click", () => {
    manualScenePreview = true;
    animateTo(1, 1200);
  });

  elements.resetAnimation.addEventListener("click", () => {
    stopAnimation();
    manualScenePreview = false;
    progress = 0;
    elements.progressSlider.value = "0";
    if (lastComputation) {
      drawScene(lastComputation);
    } else {
      renderAll();
    }
  });

  for (const id of NUMBER_IDS) {
    numberInputs[id].addEventListener("input", () => {
      renderAll();
    });
  }

  elements.labDimension.addEventListener("change", () => {
    const nextN = clamp(Number(elements.labDimension.value) || labState.n, 2, 6);
    elements.labDimension.value = String(nextN);
    labState.n = nextN;
    labState.matrix = randomMatrixN(nextN);
    rebuildNotationLab(true);
  });

  elements.labConcept.addEventListener("change", () => {
    labState.concept = elements.labConcept.value || "column-image";
    rebuildNotationLab(true);
  });

  elements.labRandomize.addEventListener("click", () => {
    labState.matrix = randomMatrixN(labState.n);
    rebuildNotationLab(true);
  });

  elements.labPrev.addEventListener("click", () => {
    labState.stepIndex = clamp(labState.stepIndex - 1, 0, labState.steps.length - 1);
    renderNotationLab();
  });

  elements.labNext.addEventListener("click", () => {
    labState.stepIndex = clamp(labState.stepIndex + 1, 0, labState.steps.length - 1);
    renderNotationLab();
  });

  elements.labReset.addEventListener("click", () => {
    labState.stepIndex = 0;
    renderNotationLab();
  });

  elements.matrixCanvas.addEventListener("pointerdown", onCanvasPointerDown);
  elements.matrixCanvas.addEventListener("pointermove", onCanvasPointerMove);
  elements.matrixCanvas.addEventListener("pointerup", endCanvasDrag);
  elements.matrixCanvas.addEventListener("pointercancel", endCanvasDrag);
  elements.matrixCanvas.addEventListener("pointerleave", endCanvasDrag);
  elements.matrixCanvas.addEventListener("wheel", onCanvasWheel, { passive: false });

  window.addEventListener("resize", resizeCanvas);
}

function init() {
  populateLessonSelect();
  registerListeners();
  resizeCanvas();
  initializeNotationLab();
  setActiveTab("studio");
  setVisualMode("2d");
  setLesson(LESSONS[0]);
}

function boot() {
  try {
    init();
  } catch (error) {
    console.error(error);
    elements.appError.hidden = false;
    elements.appError.textContent =
      "The lesson app failed to initialize. Check browser console and ensure all project files are in the same folder.";
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
